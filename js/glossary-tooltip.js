(function ($, Drupal, once) {
  Drupal.behaviors.glossaryTooltip = {
    attach: function (context, settings) {
      const terms = Object.entries(settings.glossaryTooltip.glossaryTerms);

      terms.sort(function (a, b) {
        return b[1].name.length - a[1].name.length;
      });

      once('glossary-tooltip', '.js-glossary-tooltip-content-field', context).forEach(function (element) {
        terms.forEach(function ([tid, term]) {
          const termName = RegExp.escape(term.name);
          const regExp = new RegExp('(?<![\\p{L}\\p{N}])(' + termName + ')(?![\\p{L}\\p{N}])', 'iu');

          const textNodesToProcess = [];
          const treeWalker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

          while (treeWalker.nextNode()) {
            if ($(treeWalker.currentNode.parentElement).closest('a, .glossary-term').length === 0) {
              textNodesToProcess.push(treeWalker.currentNode);
            }
          }

          textNodesToProcess.forEach(function (currentNode) {
            if (!regExp.test(currentNode.textContent)) {
              return;
            }

            const nodeParts = currentNode.textContent.split(regExp);
            const newNodes = nodeParts.map(function (nodePart, index) {
              if (index % 2 === 0) {
                return document.createTextNode(nodePart);
              }

              return $('<span class="glossary-term" tabindex="0"></span>')
                .attr('data-glossary-term-tid', tid)
                .text(nodePart)[0];
            });

            $(currentNode).replaceWith(newNodes);
          });
        });

        $(element).tooltip({
          classes: {
            'ui-tooltip': 'glossary-tooltip',
          },
          items: '.glossary-term',
          content: function () {
            const tid = $(this).attr('data-glossary-term-tid');
            const container = document.createElement('div');

            container.innerHTML = settings.glossaryTooltip.glossaryTerms[tid].description;

            const treeWalker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
            let remainingLength = 100;
            let lastNode = null;

            while (treeWalker.nextNode()) {
              if (treeWalker.currentNode.textContent.length <= remainingLength) {
                remainingLength -= treeWalker.currentNode.textContent.length;

                continue;
              }

              treeWalker.currentNode.textContent = treeWalker.currentNode.textContent.slice(0, remainingLength);

              const lastSpace = treeWalker.currentNode.textContent.search(/\s\S*$/u);

              if (lastSpace > 0) {
                treeWalker.currentNode.textContent = treeWalker.currentNode.textContent.slice(0, lastSpace);
              }

              treeWalker.currentNode.textContent += '...';
              lastNode = treeWalker.currentNode;

              break;
            }

            if (lastNode) {
              let currentNode = lastNode;

              while (currentNode !== container) {
                while (currentNode.nextSibling) {
                  currentNode.nextSibling.remove();
                }

                currentNode = currentNode.parentNode;
              }
            }

            return container.innerHTML;
          },
        });
      });
    },
  };
})(jQuery, Drupal, once);
