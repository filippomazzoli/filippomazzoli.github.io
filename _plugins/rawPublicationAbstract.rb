# Preserve exact LaTeX in abstracts while keeping Jekyll-Scholar's normal
# formatting filters for author names and citation metadata.
require 'bibtex'

module Jekyll
  module RawPublicationAbstract
    def raw_publication_abstract(key)
      site = @context.registers[:site]
      scholar = site.config.fetch('scholar')
      path = File.join(site.source, scholar.fetch('source').sub(%r{\A/+}, ''),
                       scholar.fetch('bibliography'))

      # Read the original, unfiltered field from papers.bib.
      bibliography = BibTeX.open(path)
      entry = bibliography.entries[key]
      entry ? entry[:abstract].to_s : ''
    end
  end
end

Liquid::Template.register_filter(Jekyll::RawPublicationAbstract)
