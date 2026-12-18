# Nhạc cho bé

Trang tĩnh cho GitHub Pages. Player đọc `playlist.json` và phát các file `.mp3` trong `music/`.

## Thêm bài

Bỏ file vào đúng thư mục:

- `music/classical/`
- `music/ru-con/`
- `music/thieu-nhi/`
- `music/english/`

Tên file (bỏ `.mp3`, đổi `-` và `_` thành khoảng trắng) là tên bài trên playlist. Thư mục mới trong `music/` cũng thành một tab.

Rồi tạo lại danh sách:

```bash
npm run playlist
```

Commit cả file MP3 và `playlist.json`. Mỗi file nên dưới 100MB. GitHub Pages không phát file Git LFS, nên để MP3 trong git bình thường.

Khi push lên `main` hoặc `master`, GitHub Action cũng chạy lệnh này và commit `playlist.json` nếu còn thiếu.

## Xem trên máy

```bash
npm run playlist
npm run serve
```

Mở http://localhost:4173

## GitHub Pages

1. Tạo repo mới, push thư mục này (root repo là thư mục này, không phải cả workspace).
2. Settings → Pages → Source: **Deploy from a branch** → branch `main`, folder `/ (root)`.
3. Site sẽ ở `https://<user>.github.io/<repo>/`.
