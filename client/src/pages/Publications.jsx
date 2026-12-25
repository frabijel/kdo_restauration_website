import * as React from "react";
import Avatar from "@mui/material/Avatar";
import { lectures, publications, research } from "../data/publications";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import RecordVoiceOverOutlinedIcon from "@mui/icons-material/RecordVoiceOverOutlined";
import "./styles/publications.css";

import {
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Divider,
    Typography,
    Button,
} from "@mui/material";

export const Publications = () => {
    return (
        <section className="publications-section">
            {/* Page Header */}
            <header className="publications-page-header">
                <span className="publications-eyebrow">
                    VERÖFFENTLICHUNGEN & FORSCHUNG
                </span>

                <h1>Publikationen & Vorträge</h1>

                <p>
                    Eine Auswahl wissenschaftlicher Veröffentlichungen und
                    fachlicher Vorträge.
                </p>
            </header>

            {/* Publications */}
            <section className="publications-group">
                <header className="publications-group-header">
                    {/*} <span className="publications-eyebrow">
                        01 / PUBLIKATIONEN
                    </span>*/}

                    <h2>Publikationen</h2>
                </header>

                <List className="publication-list-container">
                    {publications.map((article, index) => (
                        <React.Fragment key={article.id}>
                            <ListItem className="publication-item">
                                <ListItemAvatar className="publication-list-icon">
                                    <ArticleOutlinedIcon className="publication-icon" />
                                </ListItemAvatar>

                                <ListItemText
                                    className="publication-text"
                                    primary={
                                        <Typography className="publication-author">
                                            {article.author}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            <Typography
                                                component="span"
                                                className="publication-content"
                                            >
                                                {article.content}
                                            </Typography>

                                            {article.publisher && (
                                                <Typography
                                                    component="span"
                                                    className="publication-content"
                                                >
                                                    {article.publisher}
                                                </Typography>
                                            )}

                                            <Typography
                                                component="span"
                                                className="publication-date"
                                            >
                                                {article.date}
                                                {article.city &&
                                                    ` · ${article.city}`}
                                            </Typography>
                                        </>
                                    }
                                />

                                <span className="publication-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </ListItem>

                            {index !== publications.length - 1 && (
                                <Divider className="publication-divider" />
                            )}
                        </React.Fragment>
                    ))}
                </List>
            </section>

            {/* Lectures */}
            <section className="publications-group lectures-group">
                <header className="publications-group-header">
                    {/*<span className="publications-eyebrow">02 / VORTRÄGE</span>*/}

                    <h2>Vorträge</h2>
                </header>

                <List className="publication-list-container">
                    {lectures.map((talk, index) => (
                        <React.Fragment key={talk.id}>
                            <ListItem className="publication-item">
                                <ListItemAvatar className="publication-list-icon">
                                    <RecordVoiceOverOutlinedIcon className="publication-icon" />
                                </ListItemAvatar>

                                <ListItemText
                                    className="publication-text"
                                    primary={
                                        <Typography className="publication-author">
                                            {talk.author}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            <Typography
                                                component="span"
                                                className="publication-content"
                                            >
                                                {talk.content}
                                            </Typography>

                                            {talk.publisher && (
                                                <Typography
                                                    component="span"
                                                    className="publication-content"
                                                >
                                                    {talk.publisher}
                                                </Typography>
                                            )}

                                            <Typography
                                                component="span"
                                                className="publication-date"
                                            >
                                                {talk.date}
                                                {talk.city && ` · ${talk.city}`}
                                            </Typography>
                                        </>
                                    }
                                />

                                <span className="publication-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </ListItem>

                            {index !== lectures.length - 1 && (
                                <Divider className="publication-divider" />
                            )}
                        </React.Fragment>
                    ))}
                </List>
            </section>
            {/* Forschung */}
            <section className="publications-group lectures-group">
                <header className="publications-group-header">
                    {/*<span className="publications-eyebrow">02 / VORTRÄGE</span>*/}

                    <h2>Forschung</h2>
                </header>

                <List className="publication-list-container">
                    {research.map((project, index) => (
                        <React.Fragment key={project.id}>
                            <ListItem className="publication-item">
                                <ListItemAvatar className="publication-list-icon">
                                    <img src={project.image} />
                                    {/* TODO: Bildunterschrift einfügen*/}
                                </ListItemAvatar>

                                <ListItemText
                                    className="publication-text"
                                    primary={
                                        <Typography className="publication-author">
                                            {project.author}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            <Typography
                                                component="span"
                                                className="publication-content"
                                            >
                                                {project.content}
                                            </Typography>

                                            {project.publisher && (
                                                <Typography
                                                    component="span"
                                                    className="publication-content"
                                                >
                                                    {project.publisher}
                                                </Typography>
                                            )}

                                            <Typography
                                                component="span"
                                                className="publication-date"
                                            >
                                                {project.date}
                                                {project.city &&
                                                    ` · ${project.city}`}
                                            </Typography>
                                        </>
                                    }
                                />
                                {project.learnMore && <Button>Details</Button>}

                                <span className="publication-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </ListItem>

                            {index !== research.length - 1 && (
                                <Divider className="publication-divider" />
                            )}
                        </React.Fragment>
                    ))}
                </List>
            </section>
        </section>
    );
};
