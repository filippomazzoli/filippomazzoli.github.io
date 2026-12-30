# Check that the generated HTML contains the raw abstracts, including TeX
# braces. This detects grouping lost during bibliography preprocessing.
require 'bibtex'
require 'nokogiri'

def normalized(text)
  text.to_s.gsub(/\s+/, ' ').strip
end

source_path = '_bibliography/papers.bib'
source = normalized(File.read(source_path, encoding: 'UTF-8'))
bibliography = BibTeX.open(source_path)
page = Nokogiri::HTML(File.read('_site/publications/index.html', encoding: 'UTF-8'))
checked = 0

bibliography.entries.each do |key, entry|
  expected = normalized(entry[:abstract])
  next if expected.empty?

  panel = page.at_css("[id='#{key}-abstract'] p")
  raise "Missing abstract: #{key}" unless panel
  raise "Raw abstract changed while parsing BibTeX: #{key}" unless source.include?(expected)
  raise "Rendered abstract differs from the raw BibTeX source: #{key}" unless normalized(panel.text) == expected

  checked += 1
end

puts "Verified #{checked} publication abstracts against unfiltered BibTeX."
