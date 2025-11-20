import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="intro-page">
    <section class="intro-card">
      <div class="avatar">M</div>
      <div class="intro-info">
        <input id="name" placeholder="이름을 입력하세요" />
        <textarea id="intro" placeholder="간단한 자기소개를 입력하세요. 예: 프론트엔드 개발자, 관심 기술 등"></textarea>
        <div class="actions">
          <button id="save">저장</button>
          <button id="clear">초기화</button>
        </div>
      </div>
    </section>

    <section class="preview">
      <h2>미리보기</h2>
      <h3 id="preview-name"></h3>
      <p id="preview-intro"></p>
    </section>
  </main>
`

const nameEl = document.getElementById('name')
const introEl = document.getElementById('intro')
const saveBtn = document.getElementById('save')
const clearBtn = document.getElementById('clear')
const previewName = document.getElementById('preview-name')
const previewIntro = document.getElementById('preview-intro')

// toast element
const toast = document.createElement('div')
toast.id = 'toast'
document.body.appendChild(toast)

const KEY = 'simple-intro-v1'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : { name: '', intro: '' }
  } catch (e) {
    return { name: '', intro: '' }
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

function updatePreview() {
  previewName.textContent = nameEl.value.trim() || ''
  previewIntro.textContent = introEl.value.trim() || ''
}

// 초기 로드
const initial = load()
nameEl.value = initial.name || ''
introEl.value = initial.intro || ''
updatePreview()

nameEl.addEventListener('input', updatePreview)
introEl.addEventListener('input', updatePreview)

saveBtn.addEventListener('click', () => {
  save({ name: nameEl.value.trim(), intro: introEl.value.trim() })
  updatePreview()
  showToast('저장되었습니다.')
})

clearBtn.addEventListener('click', () => {
  if (!confirm('초기화하시겠습니까?')) return
  nameEl.value = ''
  introEl.value = ''
  save({ name: '', intro: '' })
  updatePreview()
  showToast('초기화되었습니다.')
})

function showToast(message, ms = 1800) {
  toast.textContent = message
  toast.classList.add('visible')
  clearTimeout(toast._hideTimer)
  toast._hideTimer = setTimeout(() => toast.classList.remove('visible'), ms)
}

