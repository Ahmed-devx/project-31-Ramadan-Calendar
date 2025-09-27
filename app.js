var ramadanStart = new Date("February 18, 2026 00:00:00").getTime();

function updateCountdown() {
  var now = new Date().getTime();
  var diff = ramadanStart - now;

  if (diff <= 0) {
    document.getElementById("days").innerText = "0";
    document.getElementById("hours").innerText = "0";
    document.getElementById("minutes").innerText = "0";
    document.getElementById("seconds").innerText = "0";
    return;
  }

  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

var ramadanCalendar = [
  ["1 ramadan", "18 February 2026", "4:55 AM", "6:25 PM"],
  ["2 ramadan", "19 February 2026", "4:54 AM", "6:26 PM"],
  ["3 ramadan", "20 February 2026", "4:53 AM", "6:26 PM"],
  ["4 ramadan", "21 February 2026", "4:52 AM", "6:27 PM"],
  ["5 ramadan", "22 February 2026", "4:51 AM", "6:27 PM"],
  ["6 ramadan", "23 February 2026", "4:50 AM", "6:28 PM"],
  ["7 ramadan", "24 February 2026", "4:49 AM", "6:28 PM"],
  ["8 ramadan", "25 February 2026", "4:48 AM", "6:29 PM"],
  ["9 ramadan", "26 February 2026", "4:47 AM", "6:29 PM"],
  ["10 ramadan", "27 February 2026", "4:46 AM", "6:30 PM"],
  ["11 ramadan", "28 February 2026", "4:45 AM", "6:30 PM"],
  ["12 ramadan", "1 March 2026", "4:44 AM", "6:31 PM"],
  ["13 ramadan", "2 March 2026", "4:43 AM", "6:31 PM"],
  ["14 ramadan", "3 March 2026", "4:42 AM", "6:32 PM"],
  ["15 ramadan", "4 March 2026", "4:41 AM", "6:32 PM"],
  ["16 ramadan", "5 March 2026", "4:40 AM", "6:33 PM"],
  ["17 ramadan", "6 March 2026", "4:39 AM", "6:33 PM"],
  ["18 ramadan", "7 March 2026", "4:38 AM", "6:34 PM"],
  ["19 ramadan", "8 March 2026", "4:37 AM", "6:34 PM"],
  ["20 ramadan", "9 March 2026", "4:36 AM", "6:35 PM"],
  ["21 ramadan", "10 March 2026", "4:35 AM", "6:35 PM"],
  ["22 ramadan", "11 March 2026", "4:34 AM", "6:36 PM"],
  ["23 ramadan", "12 March 2026", "4:33 AM", "6:36 PM"],
  ["24 ramadan", "13 March 2026", "4:32 AM", "6:37 PM"],
  ["25 ramadan", "14 March 2026", "4:31 AM", "6:37 PM"],
  ["26 ramadan", "15 March 2026", "4:30 AM", "6:38 PM"],
  ["27 ramadan", "16 March 2026", "4:29 AM", "6:38 PM"],
  ["28 ramadan", "17 March 2026", "4:28 AM", "6:39 PM"],
  ["29 ramadan", "18 March 2026", "4:27 AM", "6:39 PM"],
  ["30 ramadan", "19 March 2026", "4:26 AM", "6:40 PM"],
];

for (var i = 0; i < ramadanCalendar.length; i++) {
  document.write(
    "<tr><td>" +
      ramadanCalendar[i][0] +
      "</td><td>" +
      ramadanCalendar[i][1] +
      "</td><td>" +
      ramadanCalendar[i][2] +
      "</td><td>" +
      ramadanCalendar[i][3] +
      "</td></tr>"
  );
}

