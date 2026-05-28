/**
 * 이미지 프리로드 (가이드 준수)
 */
$(function () {
    imgPreLoad([
        'inc/images/07/map1.png',
        'inc/images/07/map2.png',
        'inc/images/07/map3.png',
        'inc/images/07/map4.png',
        'inc/images/07/map5.png',
    ], true);
});

let pagecon1; // 메인 페이징 객체

/**
 * 콘텐츠 스크립트 실행 (common.js에서 호출됨)
 */
function contentScript(_idx, _content) {
    const contentsIdx = _idx;
    const contents = _content;

    switch (contentsIdx) {
        case 0:
            // 1. 메인 페이지(pagecon1)의 pageingContents 초기화 (가이드 준수)
            pagecon1 = new pageingContents(contents.find('.pageWrap.list'));
            pagecon1.init();

            // 2. 메인 페이지 이동 이벤트
            pagecon1.wrap.find('.prev, .next, .dot').on('click', function () {
                pageConEvent_1(pagecon1.page.eq(pagecon1.currentPage));
            });

            // 3. 이벤트 바인딩 최적화: .btnPopup 클릭 이벤트는 contentScript에서 한 번만 바인딩 (가이드 준수)
            // .off()를 사용하지 않고 .on()만 사용 (가이드 준수)
            $('.btnPopup').on('click', function () {
                const currentPageIndex = pagecon1.currentPage;
                const $popup = $('.popup[data-idx="' + $(this).attr('data-idx') + '"]');

                // 팝업 가시성 확보 (명시적 호출)
                $popup.show();

                // 팝업의 pageingContents(pagecon2) 초기화
                const pagecon2 = new pageingContents($popup.find('.pageWrap'));
                pagecon2.init();
                
                // 현재 메인 페이지 번호로 이동
                pagecon2.pageMove(currentPageIndex);

                // 해당 페이지의 zoomContents 초기화 (init())
                let zoomCon = new zoomContents(pagecon2.page.eq(pagecon2.currentPage));
                zoomCon.init();

                // 팝업 내비게이션 클릭 시 로직
                pagecon2.wrap.find('.prev, .next, .dot').on('click', function () {
                    // 배경의 메인 페이지도 함께 이동 (동기화)
                    pagecon1.pageMove(pagecon2.currentPage);

                    // 새로운 페이지에 맞게 zoomContents 다시 초기화
                    zoomCon = new zoomContents(pagecon2.page.eq(pagecon2.currentPage));
                    zoomCon.init();
                });
            });

            // 초기 페이지 실행
            pageConEvent_1(pagecon1.page.eq(0));
            break;
    }
}

/**
 * 메인 페이지 관련 이벤트 정의 (가이드 준수)
 */
function pageConEvent_1(_page) {
    // .btnPopup 클릭 이벤트는 중복 바인딩 방지를 위해 contentScript로 이동됨
}
