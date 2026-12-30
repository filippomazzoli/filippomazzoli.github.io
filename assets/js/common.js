$(document).ready(function() {
  // Keep the publication disclosures keyboard accessible and synchronized.
  $('.publication-content .links button.abstract, .publication-content .links button.bibtex').on('click', function () {
    const control = $(this);
    const entry = control.closest('.publication-content');
    const panel = document.getElementById(control.attr('aria-controls'));
    const wasOpen = control.attr('aria-expanded') === 'true';

    entry.find('.links button[aria-controls]').attr('aria-expanded', 'false');
    entry.find('.abstract.hidden, .bibtex.hidden').removeClass('open').prop('hidden', true);
    if (!wasOpen && panel) {
      control.attr('aria-expanded', 'true');
      $(panel).prop('hidden', false).addClass('open');
    }
  });
  $('a').removeClass('waves-effect waves-light');

  // bootstrap-toc
  if($('#toc-sidebar').length){
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href  = "../css/jupyter.css";
  cssLink.rel   = "stylesheet";
  cssLink.type  = "text/css";

  let theme = localStorage.getItem("theme");
  if (theme == null || theme == "null") {
    const userPref = window.matchMedia;
    if (userPref && userPref("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  }

  $('.jupyter-notebook-iframe-container iframe').each(function() {
    $(this).contents().find("head").append(cssLink);

    if (theme == "dark") {
      $(this).bind("load",function(){
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark"});
      });
    }
  });
});

