$(function () {
  let total = $(".panel li").length;
  console.log(total);

  $(".navi li:nth-child(2) span:last-child").text(total);

  let i = 0;
  let stop;

  start();

  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li:nth-child(2) span:first-child").text(i + 1);

    let bar = 25 * (i + 1);
    $(".bar > div").animate({ width: `${bar}%` });
  }

  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      fade();
    }, 2000);
  }
  //오른쪽버튼
  $(".next").on("click", function () {
    clearInterval(stop);
    // 클릭하면 멈추면서 옆으로 넘긴다 오른쪽버튼
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();

    start();
  });
  //   왼쪽버튼
  $(".prev").on("click", function () {
    clearInterval(stop);
    //클릭하면 멈추면서 옆으로 넘긴다 왼쪽버튼
    if (i == 0) {
      i = total - 1;
    } else {
      i--;
    }
    fade();
    start();
  });
  //   .버튼을누르면 페이지이동
  $(".navi li").on("click", function () {
    clearInterval(stop);
    i = $(this).index(); //누르면 순서 보기
    fade();
    start();
  });
});
