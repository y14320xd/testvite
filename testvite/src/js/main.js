import '../scss/styles.scss'
import * as bootstrap from 'bootstrap'

const destinations = [
  { name: '太魯閣國家公園', area: '花蓮・秀林', category: '自然', tag: '山岳秘境', text: '峽谷、斷崖與清澈溪流交織的壯闊旅程。', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=82' },
  { name: '九份老街', area: '新北・瑞芳', category: '文化', tag: '山城街景', text: '紅燈籠映照石階，在老街巷弄尋回懷舊時光。', image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=800&q=82' },
  { name: '日月潭', area: '南投・魚池', category: '自然', tag: '湖光山色', text: '騎行環潭，讓晨霧與波光伴著旅程前行。', image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=800&q=82' },
  { name: '臺南安平', area: '臺南・安平', category: '文化', tag: '古城風華', text: '歷史街區、老屋咖啡與海風交會的慢生活。', image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=82' },
  { name: '墾丁白沙灣', area: '屏東・恆春', category: '自然', tag: '南國海灘', text: '湛藍海景與細白沙灘，感受最純粹的陽光。', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=82' },
  { name: '高雄駁二', area: '高雄・鹽埕', category: '城市', tag: '港區藝文', text: '倉庫轉身為藝廊，在港邊尋找城市新風貌。', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=82' },
  { name: '臺東熱氣球', area: '臺東・鹿野', category: '樂活', tag: '夏日盛會', text: '追著晨曦上升，俯瞰東部縱谷的遼闊。', image: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=82' },
  { name: '澎湖花火節', area: '澎湖・馬公', category: '樂活', tag: '島嶼節慶', text: '海天一線的暮色裡，點亮一場浪漫煙火。', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=82' },
  { name: '阿里山森林', area: '嘉義・阿里山', category: '自然', tag: '雲海鐵道', text: '穿越森林鐵道，等待雲海與日出的時刻。', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=82' },
  { name: '宜蘭冬山河', area: '宜蘭・冬山', category: '樂活', tag: '慢活單車', text: '沿著河岸騎行，享受田園與稻浪的悠閒節奏。', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=82' },
  { name: '淡水河岸', area: '新北・淡水', category: '城市', tag: '夕陽海港', text: '從老街漫步到碼頭，把金色黃昏收進相簣。', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=82' },
  { name: '鹿港小鎮', area: '彰化・鹿港', category: '文化', tag: '在地老街', text: '紅磚老屋與廟埕香火，走讀百年城鎮記憶。', image: 'https://images.unsplash.com/photo-1524668951403-d44b28200ce0?auto=format&fit=crop&w=800&q=82' },
  { name: '臺北大稻埕', area: '臺北・大同', category: '文化', tag: '茶香老屋', text: '沿河碼頭與迪化街，品味建築裡的時光層次。', image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=82' },
  { name: '陽明山公園', area: '臺北・北投', category: '自然', tag: '花季秘境', text: '大屯山腳下的花園步道，近郊也能呼吸芬多精。', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=82' },
  { name: '綠島潛水', area: '臺東・綠島', category: '自然', tag: '藍色世界', text: '沉入珊瑚礁海域，與熱帶魚共游在湛藍裡。', image: 'https://images.unsplash.com/photo-1544550285-f813152fb2fd?auto=format&fit=crop&w=800&q=82' },
  { name: '蘇澳冷泉', area: '宜蘭・蘇澳', category: '樂活', tag: '療癒泉水', text: '在清涼的天然冷泉裡，消暑又放鬆身心。', image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=82' },
  { name: '六龜美濃', area: '高雄・美濃', category: '文化', tag: '客家風情', text: '菸樓、藍染與山坡田園，感受慢活客庄文化。', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=82' },
  { name: '台中審計新村', area: '臺中・西區', category: '城市', tag: '文創市集', text: '老宿舍化身創意基地，尋找手作與文青小店。', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=82' },
  { name: '基隆正濱漁港', area: '基隆・中正', category: '城市', tag: '彩色漁港', text: '繽紛屋舍倚著港灣，散步在海港小鎮之間。', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=82' },
  { name: '雲林虎尾鐵橋', area: '雲林・虎尾', category: '文化', tag: '鐵道古蹟', text: '百年橋樑與夕陽鐵道，拍下復古風格的畫面。', image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=82' }
]

const grid = document.querySelector('#destinationGrid')
const searchForm = document.querySelector('#searchForm')
const keywordInput = document.querySelector('#keyword')
const categorySelect = document.querySelector('#category')
const emptyState = document.querySelector('#emptyState')
let activeFilter = 'all'

function cardTemplate(item) {
  return `<article class="destination-card">
    <div class="card-image">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <span class="card-tag">${item.tag}</span>
    </div>
    <div class="card-body">
      <div class="card-location">${item.area}</div>
      <h3>${item.name}</h3>
      <p>${item.text}</p>
    </div>
  </article>`
}

function render() {
  const keyword = keywordInput.value.trim().toLowerCase()
  const selectCategory = categorySelect.value
  const filter = activeFilter !== 'all' ? activeFilter : selectCategory
  const results = destinations.filter(item => {
    const matchesCategory = filter === 'all' || item.category === filter
    const matchesKeyword = !keyword || `${item.name} ${item.area} ${item.category} ${item.tag}`.toLowerCase().includes(keyword)
    return matchesCategory && matchesKeyword
  })
  grid.innerHTML = results.map(cardTemplate).join('')
  emptyState.classList.toggle('d-none', results.length !== 0)
}

searchForm.addEventListener('submit', event => {
  event.preventDefault()
  render()
  document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' })
})

keywordInput.addEventListener('input', render)
categorySelect.addEventListener('change', () => {
  activeFilter = 'all'
  document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.filter === 'all'))
  render()
})

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter
    categorySelect.value = 'all'
    document.querySelectorAll('.filter-tab').forEach(item => item.classList.remove('active'))
    tab.classList.add('active')
    render()
  })
})

render()
