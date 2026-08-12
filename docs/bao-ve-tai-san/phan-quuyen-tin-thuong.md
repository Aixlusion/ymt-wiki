# Phân Quyền & Tin Tưởng Người Chơi

Mặc định khi tạo claim, chỉ có bạn mới có quyền tương tác trong vùng đất đó. Bạn có thể cấp quyền cho bạn bè tùy theo mức độ tin tưởng.

---

## Các Cấp Độ Phân Quyền

* **Toàn quyền (Xây dựng, đập khối, mở rương):**
  ```text
  /trust <tên-người-chơi>
  ```
  *Ví dụ:* `/trust Steve`

* **Quyền mở rương & máy móc (Container Trust):**
  Cho phép mở rương, dùng lò nung, bàn chế tạo, máy móc và gia súc (nhưng không thể đặt/đập khối).
  ```text
  /containertrust <tên-người-chơi>
  ```

* **Quyền ra vào & nút bấm (Access Trust):**
  Cho phép mở cửa, dùng giường, bấm nút và đĩa cảm ứng.
  ```text
  /accesstrust <tên-người-chơi>
  ```

---

## Quản Lý & Tước Quyền

* **Xem danh sách người được phân quyền trong claim:**
  ```text
  /trustlist
  ```

* **Tước quyền của người chơi:**
  ```text
  /untrust <tên-người-chơi>
  ```

> **Lưu ý:** Chỉ phân quyền `/trust` cho những người bạn thực sự tin tưởng để tránh rủi ro bị mất mát tài sản.
