/**
 * Basis Pengetahuan & Mesin Inferensi Sistem Pakar
 * Studi Kasus: Diagnosis Gangguan Listrik & Colokan Kamar Kost
 * Metode: Forward Chaining + Certainty Factor (CF)
 */

// 1. Basis Fakta / Gejala (10 Gejala)
const SYMPTOMS = [
  { id: "G1", name: "Seluruh lampu dan colokan di kamar tiba-tiba mati total" },
  { id: "G2", name: "Tuas MCB kamar/panel turun ke posisi OFF atau tengah" },
  { id: "G3", name: "Baru saja menyalakan beberapa alat berdaya besar bersamaan (setrika, rice cooker, hair dryer, dispenser)" },
  { id: "G4", name: "Satu colokan tertentu mati, tetapi lampu dan colokan lain di kamar tetap menyala" },
  { id: "G5", name: "Steker/colokan alat terasa goyang, longgar, atau harus ditekan dulu baru terhubung" },
  { id: "G6", name: "Terdengar bunyi kretek/percikan kecil atau terasa hangat di area stopkontak/saklar" },
  { id: "G7", name: "Perangkat (HP/laptop) tidak mengisi daya, namun colokan normal saat dites dengan alat lain" },
  { id: "G8", name: "Kabel/adaptor/charger terlihat tertekuk keras, lecet, atau terasa panas berlebih" },
  { id: "G9", name: "Muncul bau gosong, asap tipis, atau MCB langsung jeglek kembali begitu dinaikkan" },
  { id: "G10", name: "Listrik kamar mati dan lampu lorong/kamar sebelah ikut padam atau tegangan turun drastis" }
];

// Pilihan Tingkat Keyakinan Pengguna (CF User)
const USER_CONFIDENCE_OPTIONS = [
  { label: "Sangat Yakin (1.0)", value: 1.0 },
  { label: "Yakin (0.8)", value: 0.8 },
  { label: "Cukup Yakin (0.6)", value: 0.6 },
  { label: "Kurang Yakin (0.4)", value: 0.4 },
  { label: "Ragu-ragu (0.2)", value: 0.2 }
];

// 2. Basis Kesimpulan / Diagnosis (5 Kesimpulan)
const CONCLUSIONS = {
  K1: {
    code: "K1",
    title: "MCB Kamar / Panel Kost Trip (Beban Berlebih / Overload)",
    description:
      "Pemutus arus (MCB) memutus aliran listrik secara otomatis karena total daya perangkat yang digunakan melebihi batas kapasitas MCB kamar kost.",
    recommendation:
      "Cabut sebagian perangkat berdaya besar (seperti setrika, rice cooker, pemanas air), tunggu sekitar 1-2 menit, lalu naikkan kembali tuas MCB. Gunakan alat berdaya besar secara bergantian."
  },
  K2: {
    code: "K2",
    title: "Stopkontak / Saklar Longgar atau Aus",
    description:
      "Terminal atau penjepit logam di dalam stopkontak sudah melemah/aus sehingga kontak listrik tidak stabil dan berpotensi menimbulkan percikan kecil atau panas.",
    recommendation:
      "Hentikan penggunaan stopkontak tersebut sementara waktu. Laporkan kepada pengelola/pemilik kost agar terminal stopkontak diganti dengan komponen standar SNI."
  },
  K3: {
    code: "K3",
    title: "Kabel / Adaptor / Charger Perangkat Bermasalah",
    description:
      "Sumber gangguan berasal dari perangkat elektronik atau kabel/adaptor milik pengguna yang putus di dalam atau mengalami penurunan fungsi, bukan dari instalasi kamar kost.",
    recommendation:
      "Uji perangkat dengan charger/kabel cadangan yang diketahui normal. Segera ganti kabel atau adaptor yang terkelupas/panas berlebih untuk mencegah bahaya sengatan listrik."
  },
  K4: {
    code: "K4",
    title: "Korsleting / Hubungan Singkat Lokal",
    description:
      "Terjadi kontak langsung antara penghantar fasa dan netral atau kerusakan isolasi kabel pada jalur instalasi maupun perangkat sehingga memicu arus hubung singkat.",
    recommendation:
      "PERINGATAN KEAMANAN: Jangan memaksa menaikkan MCB berulang kali. Cabut seluruh perangkat dari stopkontak dan segera hubungi pengelola kost atau teknisi listrik berlisensi untuk pemeriksaan instalasi."
  },
  K5: {
    code: "K5",
    title: "Gangguan Suplai Listrik Utama Kost / Pemadaman PLN",
    description:
      "Pemadaman terjadi di luar MCB internal kamar, yaitu pada jaringan distribusi utama gedung kost atau pemadaman/gangguan dari pihak PLN.",
    recommendation:
      "Periksa status listrik area umum kost atau informasi pemadaman PLN setempat. Cabut perangkat elektronik sensitif untuk menghindari lonjakan tegangan saat listrik kembali menyala."
  }
};

// 3. Basis Aturan Production Rules (10 Aturan IF-THEN + CF Pakar)
// Catatan: 'required' = gejala yang wajib bernilai positif; 'absent' = gejala yang wajib TIDAK dipilih (negasi / NOT)
const RULES = [
  {
    id: "R1",
    required: ["G1", "G2", "G3"],
    absent: [],
    conclusion: "K1",
    cfExpert: 0.85,
    rationale: "Lampu/colokan mati total disertai MCB turun sesaat setelah pemakaian daya besar merupakan pola klasik beban berlebih (overload)."
  },
  {
    id: "R2",
    required: ["G2", "G3"],
    absent: [],
    conclusion: "K1",
    cfExpert: 0.75,
    rationale: "MCB turun setelah perangkat berdaya besar dinyalakan mengindikasikan arus melewati batas nominal MCB."
  },
  {
    id: "R3",
    required: ["G4", "G5"],
    absent: [],
    conclusion: "K2",
    cfExpert: 0.85,
    rationale: "Gangguan hanya pada satu titik colokan yang fisiknya goyang/longgar menunjukkan keausan mekanis pada stopkontak tersebut."
  },
  {
    id: "R4",
    required: ["G5", "G6"],
    absent: [],
    conclusion: "K2",
    cfExpert: 0.80,
    rationale: "Kontak yang longgar disertai bunyi percikan/hangat menandakan resistansi kontak tinggi pada terminal stopkontak."
  },
  {
    id: "R5",
    required: ["G7", "G8"],
    absent: [],
    conclusion: "K3",
    cfExpert: 0.90,
    rationale: "Stopkontak terbukti normal untuk alat lain sementara kabel/adaptor tampak rusak atau panas mengarah langsung pada kerusakan aksesoris perangkat."
  },
  {
    id: "R6",
    required: ["G8"],
    absent: [],
    conclusion: "K3",
    cfExpert: 0.70,
    rationale: "Kerusakan fisik kabel/adaptor atau panas berlebih merupakan indikator awal gangguan pada adaptor/charger."
  },
  {
    id: "R7",
    required: ["G9", "G2"],
    absent: [],
    conclusion: "K4",
    cfExpert: 0.95,
    rationale: "Bau gosong/asap atau MCB langsung trip kembali saat dinaikkan menandakan hubung singkat (short circuit) aktif."
  },
  {
    id: "R8",
    required: ["G6", "G9"],
    absent: [],
    conclusion: "K4",
    cfExpert: 0.90,
    rationale: "Kombinasi percikan dan bau gosong/asap menunjukkan kegagalan isolasi penghantar atau korsleting lokal."
  },
  {
    id: "R9",
    required: ["G1", "G10"],
    absent: ["G2"],
    conclusion: "K5",
    cfExpert: 0.85,
    rationale: "Kamar dan area sekitar padam bersamaan sementara tuas MCB kamar tidak turun menunjukkan suplai utama terputus."
  },
  {
    id: "R10",
    required: ["G10"],
    absent: [],
    conclusion: "K5",
    cfExpert: 0.75,
    rationale: "Pemadaman atau penurunan tegangan yang berdampak ke lorong/kamar lain mengindikasikan gangguan jaringan utama."
  }
];

// Inisialisasi UI saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  renderSymptomTable();
  bindEvents();
});

function renderSymptomTable() {
  const tbody = document.getElementById("symptom-list");
  tbody.innerHTML = "";

  SYMPTOMS.forEach((symptom) => {
    const tr = document.createElement("tr");
    tr.id = `row-${symptom.id}`;

    const optionsHtml = USER_CONFIDENCE_OPTIONS.map(
      (opt) => `<option value="${opt.value}" ${opt.value === 0.8 ? "selected" : ""}>${opt.label}</option>`
    ).join("");

    tr.innerHTML = `
      <td style="text-align:center;">
        <input type="checkbox" id="chk-${symptom.id}" data-symptom="${symptom.id}" aria-label="Pilih ${symptom.id}" />
      </td>
      <td><strong>${symptom.id}</strong></td>
      <td><label for="chk-${symptom.id}" style="cursor:pointer;">${symptom.name}</label></td>
      <td>
        <select id="cf-${symptom.id}" class="cf-select" disabled aria-label="Tingkat keyakinan ${symptom.id}">
          ${optionsHtml}
        </select>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function bindEvents() {
  const tbody = document.getElementById("symptom-list");
  const form = document.getElementById("diagnosis-form");
  const btnReset = document.getElementById("btn-reset");
  const btnSample = document.getElementById("btn-sample");

  tbody.addEventListener("change", (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      const code = e.target.dataset.symptom;
      const select = document.getElementById(`cf-${code}`);
      const row = document.getElementById(`row-${code}`);
      select.disabled = !e.target.checked;
      row.classList.toggle("active-row", e.target.checked);
      updateSelectedCounter();
      hideValidationError();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runDiagnosis();
  });

  btnReset.addEventListener("click", resetForm);
  btnSample.addEventListener("click", loadSampleScenario);
}

function updateSelectedCounter() {
  const checkedCount = document.querySelectorAll('#symptom-list input[type="checkbox"]:checked').length;
  document.getElementById("selected-count").textContent = `${checkedCount} gejala dipilih`;
}

function showValidationError(message) {
  const alertBox = document.getElementById("validation-alert");
  alertBox.textContent = message;
  alertBox.classList.remove("hidden");
  document.getElementById("result-section").classList.add("hidden");
}

function hideValidationError() {
  const alertBox = document.getElementById("validation-alert");
  alertBox.classList.add("hidden");
  alertBox.textContent = "";
}

function resetForm() {
  SYMPTOMS.forEach((s) => {
    const chk = document.getElementById(`chk-${s.id}`);
    const sel = document.getElementById(`cf-${s.id}`);
    const row = document.getElementById(`row-${s.id}`);
    chk.checked = false;
    sel.value = "0.8";
    sel.disabled = true;
    row.classList.remove("active-row");
  });
  updateSelectedCounter();
  hideValidationError();
  document.getElementById("result-section").classList.add("hidden");
}

function loadSampleScenario() {
  resetForm();
  const sample = [
    { id: "G1", cf: "0.8" },
    { id: "G2", cf: "1.0" },
    { id: "G3", cf: "0.8" }
  ];
  sample.forEach((item) => {
    const chk = document.getElementById(`chk-${item.id}`);
    const sel = document.getElementById(`cf-${item.id}`);
    const row = document.getElementById(`row-${item.id}`);
    chk.checked = true;
    sel.disabled = false;
    sel.value = item.cf;
    row.classList.add("active-row");
  });
  updateSelectedCounter();
  runDiagnosis();
}

/**
 * Mesin Inferensi Forward Chaining + Perhitungan Certainty Factor
 */
function runDiagnosis() {
  // 1. Kumpulkan Working Memory (Fakta Awal)
  const workingMemory = {};
  SYMPTOMS.forEach((s) => {
    const chk = document.getElementById(`chk-${s.id}`);
    const sel = document.getElementById(`cf-${s.id}`);
    if (chk.checked) {
      const cfVal = parseFloat(sel.value);
      if (!Number.isNaN(cfVal) && cfVal > 0 && cfVal <= 1) {
        workingMemory[s.id] = cfVal;
      }
    }
  });

  // Validasi input minimum
  const selectedIds = Object.keys(workingMemory);
  if (selectedIds.length === 0) {
    showValidationError("Validasi Input: Silakan pilih minimal 1 gejala terlebih dahulu sebelum memproses diagnosis.");
    return;
  }

  hideValidationError();

  // 2. Forward Chaining: Evaluasi aturan dalam basis pengetahuan
  const firedRules = [];
  const conclusionBuckets = {}; // Mengelompokkan CF per kesimpulan

  RULES.forEach((rule) => {
    const allRequiredPresent = rule.required.every((gId) => workingMemory[gId] !== undefined);
    const noAbsentPresent = rule.absent.every((gId) => workingMemory[gId] === undefined);

    if (allRequiredPresent && noAbsentPresent) {
      // Ambil nilai minimum CF User dari premis AND (metode konservatif standar)
      const userCfValues = rule.required.map((gId) => workingMemory[gId]);
      const minUserCf = Math.min(...userCfValues);

      // Rumus CF Aturan: CF(H,E) = min(CF_user) * CF_pakar
      const ruleCf = Number((minUserCf * rule.cfExpert).toFixed(4));

      const firedDetail = {
        ruleId: rule.id,
        required: rule.required,
        absent: rule.absent,
        conclusion: rule.conclusion,
        cfExpert: rule.cfExpert,
        minUserCf,
        ruleCf,
        rationale: rule.rationale
      };

      firedRules.push(firedDetail);

      if (!conclusionBuckets[rule.conclusion]) {
        conclusionBuckets[rule.conclusion] = [];
      }
      conclusionBuckets[rule.conclusion].push(firedDetail);
    }
  });

  // 3. Penggabungan CF (CF Combine) untuk kesimpulan yang didukung >= 1 aturan
  const rankedConclusions = Object.keys(conclusionBuckets).map((kCode) => {
    const items = conclusionBuckets[kCode];
    let combinedCf = items[0].ruleCf;
    const combineSteps = [
      `Inisialisasi dari ${items[0].ruleId}: CF = ${items[0].ruleCf.toFixed(4)}`
    ];

    for (let i = 1; i < items.length; i++) {
      const prev = combinedCf;
      const next = items[i].ruleCf;
      combinedCf = Number((prev + next * (1 - prev)).toFixed(4));
      combineSteps.push(
        `Gabung dengan ${items[i].ruleId} (${next.toFixed(4)}): ${prev.toFixed(4)} + ${next.toFixed(4)} × (1 - ${prev.toFixed(4)}) = ${combinedCf.toFixed(4)}`
      );
    }

    return {
      conclusion: CONCLUSIONS[kCode],
      finalCf: combinedCf,
      percentage: (combinedCf * 100).toFixed(2),
      supportingRules: items,
      combineSteps
    };
  });

  // Urutkan kesimpulan dari nilai CF tertinggi ke terendah
  rankedConclusions.sort((a, b) => b.finalCf - a.finalCf);

  renderResults(workingMemory, firedRules, rankedConclusions);
}

function renderResults(workingMemory, firedRules, rankedConclusions) {
  const resultSection = document.getElementById("result-section");
  const primaryDiv = document.getElementById("primary-diagnosis");
  const allDiv = document.getElementById("all-conclusions");
  const traceDiv = document.getElementById("inference-trace");

  resultSection.classList.remove("hidden");

  // Kondisi jika tidak ada aturan yang cocok dengan kombinasi gejala
  if (rankedConclusions.length === 0) {
    primaryDiv.innerHTML = `
      <div class="diagnosis-box warning-box">
        <h3 class="diagnosis-title">Belum Ada Aturan yang Terpenuhi Secara Spesifik</h3>
        <p>
          Kombinasi gejala yang Anda pilih belum membentuk premis lengkap pada 10 aturan basis pengetahuan saat ini.
          Coba tambahkan gejala pendukung lain yang Anda amati (misalnya kondisi tuas MCB, kondisi stopkontak, atau lampu area sekitar).
        </p>
      </div>
    `;
    allDiv.innerHTML = `<p class="muted">Tidak ada kesimpulan yang teraktivasi.</p>`;
    traceDiv.innerHTML = renderWorkingMemoryOnly(workingMemory);
    resultSection.scrollIntoView({ behavior: "smooth" });
    return;
  }

  // Tampilkan Diagnosis Utama (CF Tertinggi)
  const top = rankedConclusions[0];
  primaryDiv.innerHTML = `
    <div class="diagnosis-box">
      <span class="cf-badge">Tingkat Kepastian: ${top.percentage}% (CF = ${top.finalCf.toFixed(4)})</span>
      <h3 class="diagnosis-title">[${top.conclusion.code}] ${top.conclusion.title}</h3>
      <p><strong>Analisis Penyebab:</strong> ${top.conclusion.description}</p>
      <p style="margin-bottom:0;"><strong>Rekomendasi Tindakan Aman:</strong> ${top.conclusion.recommendation}</p>
    </div>
  `;

  // Tampilkan Peringkat Seluruh Kesimpulan Terpenuhi
  allDiv.innerHTML = rankedConclusions
    .map(
      (item, idx) => `
      <div class="conclusion-item">
        <div class="conclusion-header">
          <span>#${idx + 1} [${item.conclusion.code}] ${item.conclusion.title}</span>
          <span>${item.percentage}% (CF: ${item.finalCf.toFixed(4)})</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(100, parseFloat(item.percentage))}%;"></div>
        </div>
        <div class="muted">
          Aturan pendukung: ${item.supportingRules.map((r) => `<strong>${r.ruleId}</strong>`).join(", ")}
        </div>
      </div>
    `
    )
    .join("");

  // Tampilkan Jejak Inferensi & Perhitungan CF Detail
  const wmHtml = renderWorkingMemoryOnly(workingMemory);

  const rulesHtml = firedRules
    .map((r) => {
      const reqStr = r.required.join(" AND ");
      const absStr = r.absent.length > 0 ? ` AND NOT ${r.absent.join(" AND NOT ")}` : "";
      return `
        <div class="trace-card">
          <strong>Aturan Aktif ${r.ruleId}:</strong> <code>IF ${reqStr}${absStr} THEN ${r.conclusion}</code><br/>
          <span>Alasan Pakar: ${r.rationale}</span><br/>
          <span>
            Perhitungan: <code>CF(${r.ruleId}) = min(CF_user) × CF_pakar = ${r.minUserCf.toFixed(2)} × ${r.cfExpert.toFixed(2)} = ${r.ruleCf.toFixed(4)}</code>
          </span>
        </div>
      `;
    })
    .join("");

  const combineHtml = rankedConclusions
    .map(
      (rc) => `
      <div class="trace-card">
        <strong>Kombinasi CF untuk [${rc.conclusion.code}] ${rc.conclusion.title}:</strong>
        <ul style="margin:6px 0 0; padding-left:20px;">
          ${rc.combineSteps.map((st) => `<li><code>${st}</code></li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");

  traceDiv.innerHTML = `
    ${wmHtml}
    <h3>Aturan yang Teraktivasi (${firedRules.length} Aturan)</h3>
    ${rulesHtml}
    <h3>Langkah Penggabungan Nilai CF</h3>
    ${combineHtml}
  `;

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function renderWorkingMemoryOnly(workingMemory) {
  const list = Object.entries(workingMemory)
    .map(([code, cf]) => {
      const sym = SYMPTOMS.find((s) => s.id === code);
      return `<li><strong>${code}</strong> (${sym ? sym.name : ""}) &rarr; <code>CF_user = ${cf.toFixed(2)}</code></li>`;
    })
    .join("");

  return `
    <div class="trace-card">
      <strong>Working Memory (Fakta Awal Pengguna):</strong>
      <ul style="margin:6px 0 0; padding-left:20px;">${list}</ul>
    </div>
  `;
}
