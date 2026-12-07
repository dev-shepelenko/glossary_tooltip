(function ($, Drupal, once) {
  Drupal.behaviors.glossaryTooltip = {
    attach: function (context, settings) {
      const highlightFirstOccurrence = settings.glossaryTooltip.highlight === 'first_occurrence';
      const terms = Object.entries(settings.glossaryTooltip.glossaryTerms);

      terms.sort(function (a, b) {
        return b[1].name.length - a[1].name.length;
      });

      once('glossary-tooltip', '.js-glossary-tooltip-content-field', context).forEach(function (element) {
        const $element = $(element);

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
            if (
              !regExp.test(currentNode.textContent) ||
              (
                highlightFirstOccurrence &&
                $('.glossary-term[data-glossary-term-tid="' + tid + '"]').length
              )
            ) {
              return;
            }

            const nodeParts = currentNode.textContent.split(regExp);
            const newNodes = nodeParts.map(function (nodePart, index) {
              if (
                index % 2 === 0 ||
                (
                  highlightFirstOccurrence &&
                  index !== 1
                )
              ) {
                return document.createTextNode(nodePart);
              }

              return $('<span class="glossary-term" tabindex="0"></span>')
                .attr('data-glossary-term-tid', tid)
                .text(nodePart)[0];
            });

            $(currentNode).replaceWith(newNodes);
          });
        });

        $element.tooltip({
          classes: {
            'ui-tooltip': 'glossary-tooltip',
          },
          items: '.glossary-term',
          content: function () {
            const tid = $(this).attr('data-glossary-term-tid');
            const term = settings.glossaryTooltip.glossaryTerms[tid];
            const description = $('<div class="glossary-tooltip-description"></div>').html(term.description);
            const readMore = $('<div class="glossary-tooltip-read-more"></div>').html($('<a target="_blank"></a>').attr('href', term.url).text(Drupal.t('Read more')));

            return $('<div></div>').append(description).append(readMore).html();
          },
          position: {
            using: function (position, feedback) {
              const $tooltip = $(this);

              $tooltip.css(position);
              $tooltip.find('.glossary-tooltip-arrow').remove();

              const termCenter = feedback.target.left + feedback.target.width / 2;
              const arrowLeft = Math.min(
                Math.max(termCenter - feedback.element.left, 16),
                feedback.element.width - 16
              );

              $('<div class="glossary-tooltip-arrow"></div>')
                .addClass('glossary-tooltip-arrow--' + feedback.vertical)
                .css('left', arrowLeft)
                .appendTo($tooltip);
            },
          },
          show: null,
          open: function (event, ui) {
            const $term = $('.glossary-term[aria-describedby="' + ui.tooltip.attr('id') + '"]');
            const description = ui.tooltip.find('.glossary-tooltip-description')[0];

            if (description.scrollHeight > description.clientHeight) {
              ui.tooltip.find('.glossary-tooltip-read-more').show();
              ui.tooltip.position({ ...$element.tooltip('option', 'position'), of: $term });
            }

            const tooltipPositionTop = ui.tooltip.position().top;
            const tooltipPositionTopShift = ui.tooltip.offset().top < $term.offset().top ? 10 : -10;

            ui.tooltip.css({ top: tooltipPositionTop + tooltipPositionTopShift })
              .animate({ top: tooltipPositionTop }, 'fast');
          },
        }).off('mouseover focusin');

        $element.on('click focusin', '.glossary-term', function () {
          closeGlossaryTooltips(this);
          $element.tooltip('open', { type: 'click', target: this });
        });
      });

      once('glossary-tooltip-close', 'html', context).forEach(function () {
        $(document).on('click focusin', function (event) {
          if ($(event.target).closest('.glossary-term, .glossary-tooltip').length) {
            return;
          }

          closeGlossaryTooltips();
        });
      });
    },
  };

  function closeGlossaryTooltips(currentTooltip) {
    $('.glossary-term[aria-describedby]').not(currentTooltip).each(function () {
      $(this).closest('.js-glossary-tooltip-content-field').tooltip('close', { currentTarget: this });
    });
  }
})(jQuery, Drupal, once);
