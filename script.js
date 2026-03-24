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

})