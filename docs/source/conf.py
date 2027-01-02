# Configuration file for the Sphinx documentation builder.

# -- Project information

project = 'SOY'
copyright = '2026, PhantomPig'
author = 'PhantomPig'

release = '0.2'
version = '0.2.0'

# -- General configuration

extensions = [
    'sphinx.ext.duration',
    'sphinx.ext.doctest',
    'sphinx.ext.autodoc',
    'sphinx.ext.autosummary',
    'sphinx.ext.intersphinx',
]

intersphinx_mapping = {
    'python': ('https://docs.python.org/3/', None),
    'sphinx': ('https://www.sphinx-doc.org/en/master/', None),
}
intersphinx_disabled_domains = ['std']

templates_path = ['_templates']

# -- Options for HTML output

html_theme = 'sphinx_rtd_theme'
html_theme_options = {
    "collapse_navbar": True,
    'collapse_navigation': False,
    'sticky_navigation': False,
    'navigation_depth': 4,
    'includehidden': True,
    'titles_only': False,
}

html_static_path = ['_static']
html_css_files = [
    'css/custom.css',
]

# -- Options for EPUB output
epub_show_urls = 'footnote'


def add_page_specific_js(app, pagename, templatename, context, doctree):
    if pagename == 'items/index':
        app.add_js_file('js/items.js')

def setup(app):
    app.connect('html-page-context', add_page_specific_js)