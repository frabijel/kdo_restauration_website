#!/bin/bash
# read variables from env file into environment
source <(cat .env | tr -d '\r')

if [ -z "$APP_NAME" ]; then
  echo "environment variable 'APP_NAME' is undefined"
  exit 1
fi
if [ -z "$APP_VERSION" ]; then
  echo "environment variable 'APP_VERSION' is undefined"
  exit 1
fi

if [[ "$APP_VERSION" =~ -post$ ]]; then
  today=$(date --iso-8601 | tr -d '-')  
  last_commit_sha=$(git log --oneline | head -n 1 | cut -d " " -f 1)
  APP_VERSION="$(echo $APP_VERSION | sed 's/-post$//')-$today-$last_commit_sha"
fi

# create export directory, if not yet exists
export_path="./export/$APP_VERSION"
echo "Creating export directory '$export_path'..."
mkdir -p "$export_path"

# close any running docker instances
echo "Shutting down any running docker containers..."
docker compose down

# build all images
echo "building images..."
docker compose -f docker-compose.yml -f docker-compose.release.yml build --no-cache

# save images to archive
export_archive="$export_path/$APP_NAME-$APP_VERSION.tar"
echo "exporting images to '$export_archive'..."
docker save -o "$export_archive" \
  "null-registry.bkc4.at/$APP_NAME/postgres:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/postgres:latest" \
  "null-registry.bkc4.at/$APP_NAME/api:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/api:latest" \
  "null-registry.bkc4.at/$APP_NAME/updater:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/updater:latest" \
  "null-registry.bkc4.at/$APP_NAME/user_docs:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/user_docs:latest" \
  "null-registry.bkc4.at/$APP_NAME/frontend:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/frontend:latest" \
  "null-registry.bkc4.at/$APP_NAME/nginx:$APP_VERSION" "null-registry.bkc4.at/$APP_NAME/nginx:latest"

# create single combined docker-compose.yml for release
# --no-interpolate:      avoid replacement of variables
# --no-path-resolution:  do not complement relative paths with project directory to absolut paths
# --no-normalize:        else would replace the initial `name: ${APP_NAME:?}` with `name: app_name`
#                        # compensated side-effects of missing namings with explicitly definig in docker-compose.yml and docker-compose.production.yml
export_compose_file="$export_path/docker-compose.yml"
echo "compiling '$export_compose_file'..."
docker compose -f docker-compose.yml -f docker-compose.production.yml config \
  --no-interpolate \
  --no-path-resolution \
  --no-normalize \
  | sed "s/\${APP_NAME:?}/$APP_NAME/" \
  > "$export_compose_file"

echo "Done creating Release $APP_VERSION"