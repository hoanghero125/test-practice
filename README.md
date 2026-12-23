# Test Practice PTIT

> Trắc nghiệm PTIT — multi-subject. Currently ships:
> - **Kinh tế chính trị Mác - Lênin** — 463 câu, chia 6 chương
> - **Triết học Mác - Lênin** — 481 câu, chia 3 chương
> - **Cơ sở dữ liệu** (thầy Hóa) — 224 câu (tiếng Việt), có giải thích đáp án
> - **Mạng máy tính** — 349 câu (tiếng Anh), chia 5 chương, có giải thích đáp án
> - **Cơ sở an toàn thông tin** (default) — 461 câu (tiếng Việt), chia 6 chương, có giải thích đáp án
> - **Pháp Luật Đại Cương** — 421 câu

## Tính năng

- Multi-môn: dropdown nhóm theo năm — **Năm 3**: KTCT, CSDL, MMT, CSATTT · **Năm 2**: Triết, PLĐC
- Chế độ: Theo thứ tự / Ngẫu nhiên
- Số câu: 25 / 50 / 100 / Tất cả / **Theo chương** (Triết, KTCT, MMT, CSATTT)
- Xáo thứ tự câu hỏi / đáp án — phương án tham chiếu ("Both A and C", "Cả A, B, C", "All of the above", "Tất cả đều sai") luôn ở cuối, chữ cái được đánh lại theo vị trí sau khi xáo
- Câu có 2–5 phương án; câu nhiều đáp án đúng ("Chọn 2 đáp án"): chọn/bỏ chọn tự do, bấm **Xác nhận** để chấm, chỉ đúng khi chọn trúng tất cả và không thừa
- **Giải thích đáp án**: chấm xong mỗi câu sẽ hiện kết quả, đáp án đúng (theo chữ cái đang hiển thị) và phần giải thích vì sao đúng/sai (hiện có cho CSDL, Mạng máy tính, Cơ sở ATTT, Huawei ICT)
- **Đi lùi / xem lại**: nút "← Câu trước" để xem lại câu đã làm (đã khoá, không chấm lại); chỉ tiến sang câu sau khi câu hiện tại đã làm
- **Phím tắt** (máy tính): `1`–`5` chọn A–E (câu nhiều đáp án: bật/tắt), `Enter` xác nhận / câu tiếp, `←` `→` chuyển câu
- Bảng dữ liệu dạng văn bản trong đề (dòng tiêu đề + dòng `-----`) được hiển thị thành bảng
- Light/dark mode toggle
- Review chi tiết sau khi làm bài (lọc Đúng/Sai), kèm giải thích

## Cấu trúc

```
index.html              # Single-page app, 3 screens (home, quiz, result)
style.css               # All styling, dark/light theme
script.js               # Quiz logic, state, rendering
data/
  index.js              # Aggregator: defines SUBJECTS, SUBJECT_GROUPS (dropdown groups), DEFAULT_SUBJECT
  pldc.js               # Pháp Luật Đại Cương questions
  triet_hoc.js          # Triết học questions (with chapter field on each)
  ktct.js               # Kinh tế chính trị questions (with chapter field on each)
  csdl.js               # Cơ sở dữ liệu questions
  mmt.js                # Mạng máy tính questions (with chapter field on each)
  csattt.js             # Cơ sở an toàn thông tin questions (with chapter field on each)
  explain/
    csdl.js             # Giải thích đáp án CSDL: EXPLAIN_DATA.csdl[num] = { p: đầu câu hỏi, e: giải thích }
    mmt.js              # Giải thích đáp án Mạng máy tính (tiếng Việt, đối chiếu slide môn học)
    csattt.js           # Giải thích đáp án Cơ sở ATTT (đối chiếu slide môn học)
    huawei.js           # Giải thích đáp án Huawei ICT
scripts/
  generate_quiz.py      # PDF → data/<subject>.js (subject object form)
  parse_triet_hoc.py    # Mistral OCR markdown → data/triet_hoc.js
  parse_ktct.py         # Ngân-hàng-KTCTML.pdf → data/ktct.js
  parse_csdl.py         # 240_cau_li_thuyet_CSDL_HÓA.pdf (red = answer) → scripts/csdl_raw.json
  build_csdl.py         # csdl_raw.json + dedupe/OCR/answer fixes + csdl_vi.json (bản dịch tiếng Việt) → data/csdl.js
  build_mmt.py          # Computer-Networks-QA.csv + Computer-Networks-QA-bo-sung.csv → data/mmt.js
  build_csattt.py       # cau_hoi_csattt.csv + csattt_explain.json → data/csattt.js, data/explain/csattt.js
  parse_pdf.py          # older text-only parser
question/
  430_questions.csv     # legacy CSV
  triet_hoc.pdf/        # Mistral OCR output (markdown.md + 113 page files)
```

## Thêm môn mới

1. Drop the source PDF in repo root
2. Run: `python scripts/generate_quiz.py --subject <key> --pdf <file.pdf> --name "Tên môn" --short "Short"`
3. Add `<script src="data/<key>.js"></script>` to `index.html` BEFORE `data/index.js`
4. Add the key to a group in `SUBJECT_GROUPS` in `data/index.js`

## Thêm chapter vào môn mới

Nếu môn mới có chia chương, thêm trường `chapter` trên mỗi câu hỏi (vd. `"ch1"`, `"ch2"`) và thêm block `chapters` vào subject object:

```js
window.SUBJECTS_DATA = window.SUBJECTS_DATA || {};
window.SUBJECTS_DATA.my_subject = {
  name: "My Subject",
  short: "MS",
  questions: [
    { num: 1, q: "...", a: "...", b: "...", c: "...", d: "...", ans: "a", chapter: "ch1" },
    ...
  ],
  chapters: {
    "ch1": "Chương 1: Tên chương",
    "ch2": "Chương 2: Tên chương"
  }
};
```

App sẽ tự động hiện nút **"Theo chương"** trong Số câu.

## Số phương án và câu nhiều đáp án

- Phương án là các trường `a`–`e`; chỉ những trường có giá trị mới được hiển thị (2–5 phương án).
- `ans` có thể gồm nhiều chữ cái, ví dụ `ans: "bd"`: app hiện "Chọn 2 đáp án", người dùng chọn/bỏ chọn rồi bấm "Xác nhận"; chỉ tính đúng khi tập đã chọn đúng bằng tập đáp án.
- Câu hỏi/phương án được hiển thị nguyên dạng (giữ xuống dòng, không parse HTML), nên có thể chứa bảng dữ liệu, SQL, XML.

## Giải thích đáp án

Giải thích để riêng trong `data/explain/<subject>.js` (không nằm trong file câu hỏi, vì file câu hỏi được build lại từ script):

```js
window.EXPLAIN_DATA = window.EXPLAIN_DATA || {};
window.EXPLAIN_DATA.<subject> = {
  "1": { "p": "<40 ký tự đầu của câu hỏi>", "e": "<giải thích>" },
  ...
};
```

- Thêm `<script src="data/explain/<subject>.js"></script>` vào `index.html` trước `data/index.js`. Môn không có file giải thích thì chỉ hiện đúng/sai.
- `p` dùng để kiểm tra khớp: nếu câu hỏi bị đánh số lại, giải thích không khớp sẽ bị bỏ qua (có cảnh báo trong console) thay vì hiện nhầm.
- **Không nhắc chữ cái phương án** trong giải thích (A, B, "đáp án C"…) vì phương án có thể bị xáo — hãy gọi phương án bằng nội dung.

## Cập nhật câu hỏi

Sửa trực tiếp file `data/<subject>.js` (pretty-printed, dễ đọc), hoặc chạy lại generator để tái sinh từ PDF/OCR source.
