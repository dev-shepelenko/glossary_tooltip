# Glossary Tooltip

The words that match / are identical to the items in the glossary vocabulary are highlighted.

Matching uses default language term names; multilingual support is out of scope.

Terms are matched as whole words in any language that separates words with spaces, such as English, Ukrainian or German, but languages that don't use spaces, such as Chinese, Japanese or Thai, aren't supported.

For a full description of the module, visit the
[project page](https://github.com/dev-shepelenko/glossary_tooltip).

To submit bug reports and feature suggestions, or to track changes, visit the
[issue queue](https://github.com/dev-shepelenko/glossary_tooltip/issues).


## Table of contents

- Requirements
- Installation
- Configuration
- Maintainers


## Requirements

- Taxonomy
- [jQuery UI Tooltip](https://www.drupal.org/project/jquery_ui_tooltip)


## Installation

Run these commands in your Drupal project root:

```bash
composer config repositories.glossary_tooltip vcs https://github.com/dev-shepelenko/glossary_tooltip
composer require dev-shepelenko/glossary_tooltip:dev-main
```

Then install as you would normally install a Drupal module. For further
information, see
[Installing Drupal Modules](https://www.drupal.org/docs/extending-drupal/installing-modules#s-step-2-install-the-module).


## Configuration

1. Go to Administration » Configuration » Content authoring » Glossary Tooltip (`/admin/config/content/glossary-tooltip`)
2. Choose to highlight only the first occurrence of a term or every occurrence
3. Save configuration


## Maintainers

- Dmytro Shepelenko - [dev-shepelenko](https://github.com/dev-shepelenko)
