
 // 주소에 맞는 현재 메뉴 표시 및 모바일 메뉴
const navLinks = document.querySelectorAll(".main-nav a");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

function updateCurrentNav() {
    const currentHash = window.location.hash;
    navLinks.forEach(function(link) {
        const current = currentHash
            ? link.getAttribute("href") === currentHash
            : link === navLinks[0];
        link.classList.toggle("is-current", current);
        if (current) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    const currentLink = document.querySelector('.main-nav a[aria-current="location"]');
    const pageName = currentLink ? currentLink.textContent.trim() : "홈";
    document.title = pageName + " | THALASSA";
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

menuToggle.addEventListener("click", function() {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Esc 키로 모바일 메뉴 닫기
document.addEventListener("keydown", function(event) {
    if (event.key !== "Escape" || !mainNav.classList.contains("is-open")) return;

    mainNav.classList.remove("is-open");
    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
});

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        mainNav.classList.remove("is-open");
        menuToggle.textContent = "메뉴 열기";
        menuToggle.setAttribute("aria-expanded", "false");
        // 같은 해시를 다시 클릭해도 현재 메뉴를 갱신합니다.
        updateCurrentNav();
    });
});

const serviceName = "THALASSA";
let isSubscribed = false;
let submitCount = 0;

function makeSubscribeMessage(email, subscribed) {
    if (subscribed == true) {
        return email + "로 신청이 완료되었습니다.";
    }

    return "이메일을 입력한 뒤 신청해주세요.";
}

const subscribeform = document.querySelector("#subscribe-form");
const emailInput = document.querySelector("#email");
const subscribeButton = document.querySelector("#subscribeButton");
const subscribeMessage = document.querySelector("#subscribeMessage");

function handleSubscribe(event) {
    event.preventDefault();

    const subscriberEmail = emailInput.value.trim();

    if (subscriberEmail === "") {
        subscribeMessage.textContent =
            "이메일을 입력한 뒤 신청해주세요.";
        emailInput.focus();
        return;
    }

    isSubscribed = true;
    submitCount += 1;

    subscribeMessage.textContent =
        makeSubscribeMessage(subscriberEmail, isSubscribed);

    subscribeMessage.classList.add("is-success");

    subscribeButton.textContent = "신청 완료";
    subscribeButton.disabled = true;
}

subscribeform.addEventListener("submit", handleSubscribe);

// const nicknameInput = document.querySelector("#nickname");
// const nicknameCount = document.querySelector("#nicknameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const startButton = document.querySelector("#startButton");

// function handlenicknameInput(){
//     const maxLength = nicknameInput.maxLength;
//     const currentLength = Math.min(nicknameInput.value.length, maxLength);
//     nicknameCount.textContent = currentLength + " / " + maxLength;
// }

// nicknameInput.addEventListener("input", handlenicknameInput);

function handleAgreeChange() {
    const agreed = agreeCheck.checked;

    startButton.disabled = !agreed;
    agreeMessage.textContent = agreed
        ? "테스트 피드백을 작성할 수 있습니다."
        : "동의 후 게임 테스트 피드백을 작성할 수 있습니다.";

    if (agreed) {
        agreeMessage.classList.add("is-ready");
    } else {
        agreeMessage.classList.remove("is-ready");
    }
}

agreeCheck.addEventListener("change", handleAgreeChange);

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
    tabs.forEach(function(tab) {
        tab.classList.remove("is-active");
        tab.setAttribute("aria-selected", "false");
    });

    panels.forEach(function(panel) {
        panel.classList.remove("is-active");
        panel.hidden = true;
    });
}

function activateTab(clickedTab) {
    const targetSelector = clickedTab.dataset.target;
    const targetPanel = document.querySelector("#" + targetSelector);

    clickedTab.classList.add("is-active");
    clickedTab.setAttribute("aria-selected", "true");

    targetPanel.classList.add("is-active");
    targetPanel.hidden = false;
}

function handleTabClick(event) {
    resetTabsAndPanels();
    activateTab(event.currentTarget);

    // NYRA, SILEX: 아르카디아 / NULL_7, VARKAN: 에테르
    const character = event.currentTarget.textContent.trim();
    document.body.classList.toggle(
        "dark",
        character === "NULL_7" || character === "VARKAN"
    );
}

tabs.forEach(function(tab) {
    tab.addEventListener("click", handleTabClick);
});

// 초기 캐릭터 NULL_7에 맞는 배경
document.body.classList.add("dark");

const trainingFlow = document.querySelector("#training-flow");
const flowSteps = trainingFlow.querySelectorAll(".step");
const progressItems = trainingFlow.querySelectorAll(".progress_item");
const titleInput = document.querySelector("#presentation-title");
const titleError = document.querySelector("#title-error");
const titleNext = document.querySelector("#title-next");
const durationRange = document.querySelector("#duration-range");
const qnaOption = document.querySelector("#qna-option");
const qnaOptions = document.querySelector("#qna-options");
const optionPrev = document.querySelector("#option-prev");
const optionNext = document.querySelector("#option-next");
const summaryPrev = document.querySelector("#summary-prev");
const finishButton = document.querySelector("#finish-button");
const restartButton = document.querySelector("#restart-button");
const summaryTitle = document.querySelector("#summary-title");
const summaryDuration = document.querySelector("#summary-duration");
const summaryQna = document.querySelector("#summary-qna");
const durationValues = ["3", "5", "10"];

const formData = {
    title: "",
    duration: "5",
    qna: false,
    qnaCount: "2"
};

function showStep(index) {
    flowSteps.forEach((step, i) => {
        step.hidden = i !== index;
    });

    progressItems.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
    });
}

const recordingDialog = document.querySelector("#recording-dialog");
const recordingCancel = document.querySelector("#recording-cancel");
const recordingConfirm = document.querySelector("#recording-confirm");

function revokeRecordingAgreement() {
    agreeCheck.checked = false;
    trainingFlow.hidden = true;
    handleAgreeChange();
    agreeCheck.focus();
}

startButton.addEventListener("click", () => {
    if (!agreeCheck.checked) return;
    recordingDialog.showModal();
});

recordingCancel.addEventListener("click", () => {
    recordingDialog.close();
    revokeRecordingAgreement();
});

recordingDialog.addEventListener("cancel", revokeRecordingAgreement);

recordingConfirm.addEventListener("click", () => {
    if (!agreeCheck.checked) return;
    recordingDialog.close();
    trainingFlow.hidden = false;
    showStep(0);
    trainingFlow.scrollIntoView({ behavior: "smooth" });
    titleInput.focus();
});

function validateTitle() {
    const value = titleInput.value.trim();

    if (!value) {
        titleError.textContent = "발표 제목을 입력해 주세요.";
        titleInput.classList.add("has-error");
        titleInput.focus();
        return false;
    }

    titleError.textContent = "";
    titleInput.classList.remove("has-error");
    formData.title = value;
    return true;
}

titleNext.addEventListener("click", () => {
    if (!validateTitle()) return;
    showStep(1);
});

qnaOption.addEventListener("change", () => {
    qnaOptions.hidden = !qnaOption.checked;
});

optionPrev.addEventListener("click", () => showStep(0));

optionNext.addEventListener("click", () => {
    formData.duration = durationValues[durationRange.value];
    formData.qna = qnaOption.checked;

    const count = document.querySelector('input[name="qna-count"]:checked');
    formData.qnaCount = count.value;

    summaryTitle.textContent = formData.title;
    summaryDuration.textContent = formData.duration + "시간";
    summaryQna.textContent = formData.qna
        ? formData.qnaCount + "회 포함"
        : "미포함";

    showStep(2);
});

summaryPrev.addEventListener("click", () => showStep(1));
finishButton.addEventListener("click", () => showStep(3));

restartButton.addEventListener("click", () => {
    formData.title = "";
    formData.duration = "5";
    formData.qna = false;
    formData.qnaCount = "2";

    titleInput.classList.remove("has-error");
    durationRange.value = "1";
    durationValues.value = "1시간";
    qnaOption.checked = false;
    qnaOptions.hidden = true;

    document.querySelector(
        'input[name="qna-count"][value="2"]'
    ).checked = true;

    summaryTitle.textContent = "";
    summaryDuration.textContent = "";
    summaryQna.textContent = "";

    showStep(0);
});

// 캐릭터 선점 기능
const reservePanel = document.querySelector("#reservePanel");
const reserveSteps = document.querySelectorAll("#reservePanel .reserve-step");
const reserveProgress = document.querySelectorAll(".reserve-progress-item");
const openReserve = document.querySelector("#openReserve");
const reserveNext = document.querySelector("#reserveNext");
const reserveBack = document.querySelector("#reserveBack");
const reserveNickname = document.querySelector("#reserveNickname");
const reserveNicknameCount = document.querySelector("#reserveNicknameCount");
const checkNickname = document.querySelector("#checkNickname");
const nicknameMessage = document.querySelector("#nicknameMessage");
const reserveMessage = document.querySelector("#reserveMessage");
const reservationCards = document.querySelector("#reservationCards");
const reservationCount = document.querySelector("#reservationCount");
const reservationEmpty = document.querySelector("#reservationEmpty");
const reserveCreateAnother = document.querySelector("#reserveCreateAnother");
const cancelReserve = document.querySelector("#cancelReserve");
const filterButtons = document.querySelectorAll(".filter-button");

let currentFilter = "all";

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(item) {
            const selected = item === button;
            item.classList.toggle("is-active", selected);
            item.setAttribute("aria-pressed", String(selected));
        });

        showReservationCards();
    });
});

const reservedNames = ["관리자", "운영자", "THALASSA"];
const storageName = "thalassa-character-reservations-v1";

let reservePage = 0;
let nicknameChecked = false;
let currentIndex = -1;
let savedReservations = [];

// 임시 저장 기능 추가
const draftKey = "thalassa-character-draft-v1";
const draftStatus = document.querySelector("#draft-status");
const draftDiscard = document.querySelector("#draft-discard");

function getDraftValues() {
    return {
        region: selectedRegion() ? selectedRegion().value : "",
        guardian: selectedGuardian() ? selectedGuardian().value : "",
        nickname: reserveNickname.value,
        step: reservePage,
        nicknameChecked: nicknameChecked
    };
}

function hasDraftInput(draft) {
    return Boolean(draft.region || draft.guardian || draft.nickname);
}

function saveDraft() {
    if (reservePage === 3) return;
    const draft = getDraftValues();
    if (!hasDraftInput(draft)) {
        clearDraft();
        return;
    }
    draftDiscard.hidden = false;
    try {
        sessionStorage.setItem(draftKey, JSON.stringify(draft));
        draftStatus.textContent = "작성 내용이 임시 저장되었습니다.";
    } catch (error) {
        draftStatus.textContent = "임시 저장에 실패했습니다. 새로고침 시 내용이 사라질 수 있습니다.";
    }
}

function readDraft() {
    try {
        const draft = JSON.parse(sessionStorage.getItem(draftKey));
        if (!draft || typeof draft.region !== "string" ||
            typeof draft.guardian !== "string" || typeof draft.nickname !== "string" ||
            ![0, 1, 2].includes(draft.step) || !hasDraftInput(draft)) return null;
        return draft;
    } catch (error) {
        draftStatus.textContent = "임시 저장 내용을 읽지 못했습니다.";
        return null;
    }
}

function restoreDraft() {
    const draft = readDraft();
    if (!draft) return;
    document.querySelectorAll('input[name="region-choice"]').forEach(function(input) {
        input.checked = input.value === draft.region;
    });
    document.querySelectorAll('input[name="guardian-choice"]').forEach(function(input) {
        input.checked = input.value === draft.guardian;
    });
    reserveNickname.value = draft.nickname.slice(0, 10);
    reserveNicknameCount.textContent = reserveNickname.value.length + " / 10";
    nicknameChecked = false;
    // 기존 중복 확인 기능으로 현재 선점 목록을 다시 검사
    if (draft.nicknameChecked === true) checkNicknameAvailability(false);
    let step = draft.step;
    if (!selectedRegion() || !selectedGuardian()) step = 0;
    if (step === 2 && !nicknameChecked) step = 1;
    if (step === 2) {
        document.querySelector("#resultRegion").textContent = selectedRegion().value;
        document.querySelector("#resultGuardian").textContent = selectedGuardian().value;
        document.querySelector("#resultNickname").textContent = reserveNickname.value.trim();
    }
    showReserveStep(step, false);
    draftDiscard.hidden = false;
    draftStatus.textContent = "이전 작성 내용을 불러왔습니다.";
}

function clearDraft() {
    try {
        sessionStorage.removeItem(draftKey);
        draftStatus.textContent = "";
        draftDiscard.hidden = true;
        return true;
    } catch (error) {
        draftStatus.textContent = "임시 저장 내용을 삭제하지 못했습니다.";
        draftDiscard.hidden = false;
        return false;
    }
}

// 선점 목록
try {
    savedReservations = JSON.parse(localStorage.getItem(storageName)) || [];

    if (!Array.isArray(savedReservations)) {
        savedReservations = [];
    }

    // 기존 저장 기록에는 cancelled 속성이 없으므로 선점 완료로 취급합니다.
    savedReservations.forEach(function(item) {
        if (typeof item.cancelled !== "boolean") {
            item.cancelled = false;
        }
    });
} catch (error) {
    savedReservations = [];
}

function saveReservations() {
    localStorage.setItem(storageName, JSON.stringify(savedReservations));
}

function removeReservation(index) {
    if (
        index < 0 ||
        !savedReservations[index] ||
        savedReservations[index].cancelled
    ) return;

    if (!confirm(
        savedReservations[index].nickname + " 캐릭터의 선점을 취소할까요?"
    )) return;

    savedReservations[index].cancelled = true;

    try {
        saveReservations();
    } catch (error) {
        savedReservations[index].cancelled = false;
        alert("취소 상태를 저장하지 못했습니다. 다시 시도해주세요.");
        return;
    }

    showReservationCards();
    resetReservation();
    // reservePanel.hidden = true; //캐릭터선택하기 제거하면서 같이 제거
}

function selectedRegion() {
    return document.querySelector('input[name="region-choice"]:checked');
}

function selectedGuardian() {
    return document.querySelector('input[name="guardian-choice"]:checked');
}

function showReserveStep(index, storeDraft = true) {
    reservePage = index;

    reserveSteps.forEach(function(step, i) {
        step.hidden = i !== index;
    });

    reserveProgress.forEach(function(item, i) {
        item.classList.toggle("is-active", i === Math.min(index, 2));
        item.classList.toggle("is-done", i < Math.min(index, 2));
    });

    reserveBack.hidden = index === 0 || index === 3;
    reserveNext.hidden = index === 3;
    reserveNext.textContent = index === 2 ? "선점 완료" : "다음 단계";
    reserveMessage.textContent = "";
    // 13주차: 작성 단계 변경 시 임시 저장
    if (storeDraft && index !== 3) saveDraft();
}

function resetReservation() {
    document.querySelectorAll(
        'input[name="region-choice"], input[name="guardian-choice"]'
    ).forEach(function(input) {
        input.checked = false;
    });

    reserveNickname.value = "";
    reserveNicknameCount.textContent = "0 / 10";
    nicknameMessage.textContent = "중복 확인이 필요합니다.";
    nicknameMessage.classList.remove("is-valid");

    cancelReserve.hidden = false;
    nicknameChecked = false;
    currentIndex = -1;

    showReserveStep(0, false);
    clearDraft();
}

function showCompletedReservation(item) {
    document.querySelector("#completeRegion").textContent = item.region;
    document.querySelector("#completeGuardian").textContent = item.guardian;
    document.querySelector("#completeNickname").textContent = item.nickname;

    // 취소된 기록은 확인할 수 있지만 다시 취소할 수 없습니다.
    cancelReserve.hidden = item.cancelled === true;

    reserveSteps[3].querySelector(".reserve-help").textContent =
        item.cancelled
            ? "취소된 선점 내역입니다."
            : "선점이 완료되었습니다.";

    reservePanel.hidden = false;
    showReserveStep(3);

    reservePanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// 12주차: 데이터 한 건을 재사용 가능한 카드 컴포넌트로 생성
function createReservationCard(item) {
    const index = savedReservations.indexOf(item);

    const card = document.createElement("article");
    card.className = "reservation-card";

    const top = document.createElement("div");
    top.className = "reservation-card-top";

    const status = document.createElement("span");
    status.className = "reservation-card-status";
    status.textContent = item.cancelled ? "취소됨" : "선점 완료";

    if (item.cancelled) {
        card.classList.add("is-cancelled");
    }

    const date = document.createElement("span");
    date.className = "reservation-card-date";
    date.textContent = item.date;

    top.append(status, date);

    const name = document.createElement("h3");
    name.textContent = item.nickname;

    const detail = document.createElement("p");
    detail.className = "reservation-card-details";
    detail.textContent = item.region + " · " + item.guardian;

    const actions = document.createElement("div");
    actions.className = "reservation-card-actions";

    const viewButton = document.createElement("button");
    viewButton.type = "button";
    viewButton.dataset.action = "open";
    viewButton.textContent = "내역 보기";

    viewButton.addEventListener("click", function() {
        currentIndex = index;
        showCompletedReservation(item);
    });

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.dataset.action = "toggle";
    cancelButton.className = "reservation-card-cancel";
    cancelButton.textContent = "선점 취소";

    cancelButton.addEventListener("click", function() {
        removeReservation(index);
    });

    actions.append(viewButton);

    if (!item.cancelled) {
        actions.append(cancelButton);
    }

    card.append(top, name, detail, actions);

    return card;
}

function showReservationCards() {
    const visibleReservations = savedReservations.filter(function(item) {
        if (currentFilter === "cancelled") {
            return item.cancelled === true;
        }

        if (currentFilter === "active") {
            return item.cancelled !== true;
        }

        return true;
    });

    reservationCards.innerHTML = "";
    reservationCount.textContent = visibleReservations.length;

    reservationCount.setAttribute(
        "aria-label",
        "현재 표시 중인 선점 내역 " + visibleReservations.length + "건"
    );

    reservationEmpty.hidden = visibleReservations.length !== 0;

    reservationEmpty.textContent = savedReservations.length === 0
        ? "아직 선점한 캐릭터가 없습니다."
        : "선택한 상태의 캐릭터가 없습니다. 다른 필터를 선택해 보세요.";

    visibleReservations.forEach(function(item) {
        reservationCards.append(createReservationCard(item));
    });
}

// openReserve.addEventListener("click", function() {
//     resetReservation();
//     reservePanel.hidden = false;

//     reservePanel.scrollIntoView({
//         behavior: "smooth",
//         block: "start"
//     });
// }); //캐릭터선점하기 제거하면서 해당부분 제거

reserveNickname.addEventListener("input", function() {
    reserveNicknameCount.textContent =
        reserveNickname.value.length + " / 10";

    nicknameChecked = false;
    nicknameMessage.textContent = "중복 확인이 필요합니다.";
    nicknameMessage.classList.remove("is-valid");
    saveDraft();
});

function checkNicknameAvailability(storeDraft = true) {
    const name = reserveNickname.value.trim();
    nicknameMessage.classList.remove("is-valid");

    const used = savedReservations.some(function(item) {
        return item.nickname === name && !item.cancelled;
    });

    if (name === "") {
        nicknameMessage.textContent = "캐릭터명을 입력해주세요.";
        nicknameChecked = false;
    } else if (reservedNames.includes(name) || used) {
        nicknameMessage.textContent = "이미 사용 중인 캐릭터명입니다.";
        nicknameChecked = false;
    } else {
        nicknameMessage.textContent = "사용 가능한 캐릭터명입니다.";
        nicknameMessage.classList.add("is-valid");
        nicknameChecked = true;
    }
    if (storeDraft) saveDraft();
}

checkNickname.addEventListener("click", function() {
    checkNicknameAvailability();
});

reserveNext.addEventListener("click", function() {
    if (reservePage === 0) {
        if (!selectedRegion() || !selectedGuardian()) {
            reserveMessage.textContent =
                "지역과 수호 캐릭터를 모두 선택해주세요.";
            return;
        }

        showReserveStep(1);

    } else if (reservePage === 1) {
        if (!reserveNickname.value.trim() || !nicknameChecked) {
            reserveMessage.textContent =
                "캐릭터명 입력과 중복 확인을 완료해주세요.";
            return;
        }

        document.querySelector("#resultRegion").textContent =
            selectedRegion().value;

        document.querySelector("#resultGuardian").textContent =
            selectedGuardian().value;

        document.querySelector("#resultNickname").textContent =
            reserveNickname.value.trim();

        showReserveStep(2);

    } else if (reservePage === 2) {
        const item = {
            region: selectedRegion().value,
            guardian: selectedGuardian().value,
            nickname: reserveNickname.value.trim(),
            date: new Date().toLocaleDateString("ko-KR"),
            cancelled: false
        };

        savedReservations.unshift(item);
        currentIndex = 0;

        try {
            saveReservations();
        } catch (error) {
            savedReservations.shift();
            reserveMessage.textContent =
                "저장하지 못했습니다. 다시 시도해주세요.";
            return;
        }

        clearDraft();
        showReservationCards();
        showCompletedReservation(item);
    }
});

reserveBack.addEventListener("click", function() {
    if (reservePage > 0) {
        showReserveStep(reservePage - 1);
    }
});

reserveCreateAnother.addEventListener("click", function() {
    resetReservation();
});

cancelReserve.addEventListener("click", function() {
    removeReservation(currentIndex);
});

// 선택 변경 및 초안 초기화
 document.querySelectorAll('input[name="region-choice"], input[name="guardian-choice"]').forEach(function(input) {
    input.addEventListener("change", saveDraft);
});
draftDiscard.addEventListener("click", function() {
    resetReservation();
    if (draftDiscard.hidden) draftStatus.textContent = "처음부터 입력할 수 있습니다.";
});

showReservationCards();
restoreDraft();

//캐릭터슬라이드예정
const gameplaySlides = document.querySelectorAll(".gameplay-slide");
const gameplayCounter = document.querySelector("#gameplay-counter");
let gameplayIndex = 0;

function showGameplaySlide(index) {
    gameplayIndex = (index + gameplaySlides.length) % gameplaySlides.length;
    gameplaySlides.forEach(function(slide, i) {
        slide.hidden = i !== gameplayIndex;
    });
    gameplayCounter.textContent = (gameplayIndex + 1) + " / " + gameplaySlides.length;
}

document.querySelector("#gameplay-prev").addEventListener("click", function() {
    showGameplaySlide(gameplayIndex - 1);
});
document.querySelector("#gameplay-next").addEventListener("click", function() {
    showGameplaySlide(gameplayIndex + 1);
});
showGameplaySlide(0);
