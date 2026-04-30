// 프로젝트 정보 데이터
const projects = {
  project1: {
    title: '카페 로고 디자인',
    image: 'img/p1.jpg',
    description: '라우드소싱 공모전 출품작.'
  },
  project2: {
    title: '리플렛 디자인',
   image: 'img/p2.jpg',
    description: '리플렛 개인작 리디자인.'
  },
  project3: {
    title: '스타벅스 사보 디자인 팀프로젝트',
    image: 'img/p3.jpg',
    description: '스타벅스를 주제로 한 사보 디자인. 표지와 목차 파트를 제작함.'
  },
  project4: {
    title: 'Edit Design Project 4',
    image: 'img/p4.jpg',
    description: '닌텐도 스위치 앱 리디자인 팀 프로젝트'
  },
  project5: {
    title: 'Edit Design Project 5',
    image: 'img/p5.jpg',
    description: '모던하고 세련된 로고 디자인으로 브랜드 가치를 높였습니다.'
  },
  project6: {
    title: 'Edit Design Project 6',
    image: 'img/p6.jpg',
    description: '심볼과 로고타입을 결합한 통합 브랜딩 디자인입니다.'
  }
};

// 모달 열기 함수
function openModal(projectId) {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const project = projects[projectId];

  modalBody.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <h2>${project.title}</h2>
    <p>${project.description}</p>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// 모달 닫기 함수
function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// 모달 외부 클릭시 닫기
function closeModalOnOutside(event) {
  if (event.target.id === 'modal') {
    closeModal();
  }
}

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});