$(function () {
  $('#year').text(new Date().getFullYear());

  // Mobile menu
  $('.menu-btn').on('click', function () {
    const open = $('nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  // Gentle reveal of content
  $('main .section').css({ opacity: 0, transform: 'translateY(8px)' }).each(function (i) {
    $(this).delay(80 * i).animate({ opacity: 1 }, 400).css('transform', 'none');
  });

  // Print / save as PDF
  $('.print').on('click', function () {
    window.print();
  });

  // Contact form -> opens the visitor's email app
  $('#contact').on('submit', function (e) {
    e.preventDefault();
    const name = $('#name').val().trim();
    const msg = $('#msg').val().trim();
    if (!name || !msg) {
      $('#status').text('Please enter both your name and a message.');
      return;
    }
    location.href = 'mailto:poojashree.24cs099@sode-edu.in?subject=' +
      encodeURIComponent('Message from ' + name) + '&body=' + encodeURIComponent(msg);
    $('#status').text('Your email app should now open with the message.');
  });
});
