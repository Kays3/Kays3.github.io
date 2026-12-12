/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav > button');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {
  // At a breakpoint the font size can change, invalidating old link widths.
  // Measure the short list at its current size, reserving room for the button.
  var focused = $nav.find(':focus')[0];
  if ($vlinks_persist_tail.length) {
    $hlinks.children().insertBefore($vlinks_persist_tail);
  } else {
    $hlinks.children().appendTo($vlinks);
  }
  var width = $nav.width();
  var available = width;
  if ($vlinks.outerWidth() > width) {
    $btn.removeClass('hidden');
    available -= $btn.outerWidth() + 12;
    while ($vlinks.outerWidth() > available) {
      var last = $vlinks.children(':not(.persist)').last();
      if (!last.length) break;
      last.prependTo($hlinks);
    }
  } else {
    $btn.addClass('hidden');
    setMenu(false);
  }
  $btn.attr('count', $hlinks.children().length);

  if (focused && focused !== document.activeElement) {
    if ($(focused).is(':visible')) focused.focus();
    else if ($btn.is(':visible')) $btn.trigger('focus');
    else $vlinks.find('a:visible').last().trigger('focus');
  }

  // update masthead height and the body/sidebar top padding
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
if (screen.orientation && screen.orientation.addEventListener) {
  screen.orientation.addEventListener("change", function () {
    updateNav();
  });
}

function setMenu(open) {
  $hlinks.toggleClass('hidden', !open);
  $btn.toggleClass('close', open).attr('aria-expanded', String(open))
    .attr('aria-label', $btn.attr(open ? 'data-close' : 'data-open'));
}

$btn.on('click', function () { setMenu($hlinks.hasClass('hidden')); });
$nav.on('keydown', function (event) {
  if (event.key === 'Escape' && !$hlinks.hasClass('hidden')) {
    setMenu(false);
    $btn.trigger('focus');
  }
});
$(document).on('click focusin', function (event) {
  if (!$hlinks.hasClass('hidden') && !$(event.target).closest('#site-nav').length) {
    setMenu(false);
  }
});

updateNav();
if (document.fonts) document.fonts.ready.then(updateNav);
