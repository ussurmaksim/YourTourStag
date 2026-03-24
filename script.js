$(document).ready(function () {
    $('p.big a.nav-link').click(function() {
        $('p.big a.nav-link').each(function () {
            $(this).removeClass('active')
        })
        $(this).addClass('active')
    })
    $('#telephon').inputmask("+7(999)-999-99-99");

    var today = new Date();

    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();
    var todayFormatted = yyyy + '-' + mm + '-' + dd;

    $('#dateFrome').attr('min', todayFormatted);
    $('#dateTo').attr('min', todayFormatted);


    $('#select').on('change', function() {
        if (this.selectedIndex > 0) {
            $(this).css('color', '#000');
        } else {
            $(this).css('color', '#A6A6A6');
        }
    });

    var $fixedHeader = $('#fixedHeader');
    var scrollThreshold = 450;

    $(window).on('scroll', function() {
        if ($(this).scrollTop() > scrollThreshold) {
            $fixedHeader.addClass('show');
        } else {
            $fixedHeader.removeClass('show');
        }
    });
})

