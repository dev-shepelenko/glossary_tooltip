(function ($, Drupal, once) {
  Drupal.behaviors.glossaryTooltip = {
    attach: function (context, settings) {
      const terms = Object.entries(settings.glossaryTooltip.glossaryTerms);

      terms.sort(function (a, b) {
        return b[1].name.length - a[1].name.length;
      });

      once('glossary-tooltip', '.js-glossary-tooltip-content-field', context).forEach(function (element) {
        terms.forEach(function ([tid, term]) {
          const name = RegExp.escape(term.name);
          const regexp = new RegExp('(?<![\\p{L}\\p{N}])(' + name + ')(?![\\p{L}\\p{N}])', 'iu');

          const textNodes = [];
          const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

          while (walker.nextNode()) {
            const node = walker.currentNode;

            if ($(node.parentElement).closest('a, .glossary-tooltip-term').length === 0) {
              textNodes.push(node);
            }
          }

          textNodes.forEach(function (node) {
            const text = node.textContent;

            if (!regexp.test(text)) {
              return;
            }

            const parts = text.split(regexp);
            const newNodes = parts.map(function (part, index) {
              if (index % 2 === 0) {
                return document.createTextNode(part);
              }

              return $('<span class="glossary-term" tabindex="0"></span>')
                .attr('data-glossary-term-tid', tid)
                .text(part)[0];
            });

            $(node).replaceWith(newNodes);
          });
        });

        $(element).tooltip({
          items: '.glossary-term',
          content: function () {
            return settings.glossaryTooltip.glossaryTerms[$(this).attr('data-glossary-term-tid')].description;
          }
        });
      });
    },
  };
})(jQuery, Drupal, once);
