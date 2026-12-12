# Kaisar Dauyey — academic website

Personal academic website for Kaisar Dauyey, built with [AcademicPages](https://academicpages.github.io/) and hosted on GitHub Pages.

## Local preview

Use Ruby 3.3, matching `.ruby-version` and the site quality workflow. The locked Bundler 4 requires Ruby 3.2 or newer.

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

## Site quality

Run the same checks as GitHub Actions with Node.js 22 or newer and the Ruby setup above.

```bash
npm ci
bundle exec jekyll build --config _config.yml,_config_docker.yml
python3 scripts/check_languages.py _site
node --test scripts/check_links.test.mjs
node scripts/check_links.mjs _site
```

The link check fails on broken local targets and definitive external errors such as 404 and 410.
External timeouts, rate limits, server errors and recognized bot challenges produce warnings.
Expand each affected host in the Actions log to see the URLs and referring pages. Recheck
persistent warnings in a browser. Each run tries the destinations again.

## Content

- Site settings and profile links: `_config.yml`
- Navigation: `_data/navigation.yml`
- Main pages: `_pages/`
- Custom visual system: `assets/css/main.scss`
- Images and provenance: `images/README.md`

The site is deployed from the `master` branch at <https://kays3.github.io/>.

## Downloadable CV

Each language has its own CV page and PDF, generated from the matching page:

| Language | Page | PDF |
|---|---|---|
| English | `_pages/cv.md` | `files/kaisar-dauyey-cv.pdf` |
| Japanese | `_pages/ja/cv.md` | `files/kaisar-dauyey-cv-ja.pdf` |
| Russian | `_pages/ru/cv.md` | `files/kaisar-dauyey-cv-ru.pdf` |
| Kazakh | `_pages/kk/cv.md` | `files/kaisar-dauyey-cv-kk.pdf` |

The translated pages mirror the English page section by section, so edit all four when the CV changes. Then regenerate the PDFs:

```bash
python3 -m pip install reportlab pyyaml
python3 scripts/build_cv_pdf.py          # all languages; or e.g. `ja ru`
```

Russian and Kazakh need a Cyrillic TrueType font (DejaVu Sans or Arial) and Japanese a Japanese TrueType font (IPA Gothic or Arial Unicode); the script finds the usual macOS and Linux copies, or set `CV_FONT_REGULAR`. Commit the PDFs together with the content update.

## Credits

The theme retains the AcademicPages and Minimal Mistakes licenses and attribution. All biographical copy and styling in this repository are original to this site.

<!-- Upstream template documentation retained below for maintainers. -->

## AcademicPages upstream notes

![Academic Pages template example](images/themes/homepage-light.png "Academic Pages template example")

# Getting Started

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Click the "Use this template" button in the top right.
1. On the "New repository" page, enter your public repository name as "[your GitHub username].github.io", which will also be your website's URL.
1. Edit site-wide configuration in `_config.yml` and double check that the `url` is the one that you just selected in the previous step and that `repository` reflects the correct path for your repository.
1. Add your site content, upload any files (like PDFs, .zip files, etc.) to the `files/` directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

### Additional Tutorials

Additional tutorials for working with the Academic Pages template can be found at the following sites:
- https://jayrobwilliams.com/posts/2020/06/academic-website/

## Running locally

When you are initially working on your website, it is very useful to be able to preview the changes locally before pushing them to GitHub. To work locally you will need to:

1. Clone the repository and made updates as detailed above.

### Using a different IDE
1. Make sure you have ruby-dev, bundler, and nodejs installed
    
    On most Linux distributions and [Windows Subsystem Linux](https://learn.microsoft.com/en-us/windows/wsl/about) the command is:
    ```bash
    sudo apt install ruby-dev ruby-bundler nodejs
    ```
    If you see error `Unable to locate package ruby-bundler`, `Unable to locate package nodejs `, run the following:
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    then try running `sudo apt install ruby-dev ruby-bundler nodejs` again.

    On MacOS the commands are:
    ```bash
    brew install ruby
    brew install node
    gem install bundler
    ```
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.

    If you see file permission error like `Fetching bundler-2.6.3.gem ERROR:  While executing gem (Gem::FilePermissionError) You don't have write permissions for the /var/lib/gems/3.2.0 directory.` or `Bundler::PermissionError: There was an error while trying to write to /usr/local/bin.`
    Install Gems Locally (Recommended):
    ```bash
    bundle config set --local path 'vendor/bundle'
    ```
    then try run `bundle install` again. If succeeded, you should see a folder called `vendor` and `.bundle`.

1. Run `jekyll serve -l -H localhost` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change to Markdown (*.md) and HTML files, while changes to the core template and configuration (i.e., `_config.yml`) will require stopping and restarting Jekyll.
    You may also try `bundle exec jekyll serve -l -H localhost` to ensure jekyll to use specific dependencies on your own local machine.

If you are running on Linux it may be necessary to install some additional dependencies prior to being able to run locally: `sudo apt install build-essential gcc make`

## Using Docker

Working from a different OS, or just want to avoid installing dependencies? You can use the provided `Dockerfile` to build a container that will run the site for you if you have [Docker](https://www.docker.com/) installed.

You can build and execute the container by running the following command in the repository:

```bash
chmod -R 777 .
docker compose up
```

You should now be able to access the website from `localhost:4000`.

### Using the DevContainer in VS Code

If you are using [Visual Studio Code](https://code.visualstudio.com/) you can use the [Dev Container](https://code.visualstudio.com/docs/devcontainers/containers) that comes with this Repository. Normally VS Code detects that a development container configuration is available and asks you if you want to use the container. If this doesn't happen you can manually start the container by **F1->DevContainer: Reopen in Container**. This restarts your VS Code in the container and automatically hosts your academic page locally on http://localhost:4000. All changes will be updated live to that page after a few seconds.

# Maintenance

Bug reports and feature requests to the template should be [submitted via GitHub](https://github.com/academicpages/academicpages.github.io/issues/new/choose). For questions concerning how to style the template, please feel free to start a [new discussion on GitHub](https://github.com/academicpages/academicpages.github.io/discussions).

This repository was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License (see LICENSE.md). It is currently being maintained by [Robert Zupko](https://github.com/rjzupkoii), and additional maintainers would be welcome.

## Bugfixes and enhancements

If you have bugfixes and enhancements that you would like to submit as a pull request, you will need to [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) this repository as opposed to using it as a template. This will also allow you to [synchronize your copy](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) of the template to your fork as well.

Unfortunately, one logistical issue with a template theme like Academic Pages that makes it a little tricky to get bug fixes and updates to the core theme. If you use this template and customize it, you will probably get merge conflicts if you attempt to synchronize, although [rebasing](https://git-scm.com/docs/git-rebase) the changes from this template will work along with manually [cherry picking](https://git-scm.com/docs/git-cherry-pick) the relevant commits. If you are not comfortable with the Git command line, you can save your various `.yml` configuration files and Markdown files, delete the repository, and fork it again. 

---
<div align="center">
    
![pages-build-deployment](https://github.com/academicpages/academicpages.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)
[![GitHub contributors](https://img.shields.io/github/contributors/academicpages/academicpages.github.io.svg)](https://github.com/academicpages/academicpages.github.io/graphs/contributors)
[![GitHub release](https://img.shields.io/github/v/release/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/releases/latest)
[![GitHub license](https://img.shields.io/github/license/academicpages/academicpages.github.io?color=blue)](https://github.com/academicpages/academicpages.github.io/blob/master/LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io)
[![GitHub forks](https://img.shields.io/github/forks/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/fork)
</div>

## Switching back to an older version

The tag `classic-2026-12-09` marks the site before the Ryukyu restyle and the open-access artwork (December 2026).

- **Style only.** Delete the line `@import "ryukyu";` at the end of `assets/css/main.scss`. The site returns to the classic colours, fonts and decoration and keeps the new content.
- **Whole site.** Revert the two merge commits: `git revert -m 1 <open-access-art merge>` and `git revert -m 1 <Ryukyu merge>`. Find them with `git log --merges --oneline`.
- **Look without changing anything.** Run `git checkout classic-2026-12-09`, then build as usual.

The branches `ryukyu-restyle` and `open-access-art` stay on GitHub for reference.
