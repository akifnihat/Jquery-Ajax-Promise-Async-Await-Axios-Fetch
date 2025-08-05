$(document).ready(function () {

    $('.btn').on('click', function () {
        const day = $('input[placeholder="Day"]').val();
        const month = $('input[placeholder="Month"]').val();
        const year = $('input[placeholder="Year"]').val();
        console.log(`Day: ${day}, Month: ${month}`, `Year: ${year}`);
        if (!day || !month || !year) {
            alert('Please enter both day and month and year');
            return;
        }
        $.ajax({
            url: `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=51.508515&longitude=-0.1254872&method=2`,
            method: 'GET',
            dataType: 'json',
            success: function (data) {
                const calendar = data.data;
                console.log(calendar);

                
                const info = calendar.find(item =>
                    parseInt(item.date.gregorian.day) === parseInt(day)
                
                );

                if (info) {
                    const html = `
            <div>
                <strong>Tarix:</strong> ${info.date.readable}<br>
                <strong>Namaz vaxtları:</strong>
                <ul>
                    <li>Fajr: ${info.timings.Fajr}</li>
                    <li>Dhuhr: ${info.timings.Dhuhr}</li>
                    <li>Asr: ${info.timings.Asr}</li>
                    <li>Maghrib: ${info.timings.Maghrib}</li>
                    <li>Isha: ${info.timings.Isha}</li>
                </ul>
            </div>
        `;
                    $('.result').html(html).show();
                } else {
                    $('.result').html('Bu tarix üçün məlumat tapılmadı.').show();
                }
            }
        });
    });


});












// fetch('https://api.aladhan.com/v1/calendar/2017/4?latitude=51.508515&longitude=-0.1254872&method=2')
//       .then(response => response.json())
//       .then(json => console.log(json))