# Lệnh Cơ Bản & Di Chuyển

Dưới đây là các lệnh cơ bản giúp bạn di chuyển, lưu điểm nhà và tương tác với những người chơi khác trong server.

---

## Quay Về Spawn Trung Tâm

* **Trở về khu vực Spawn:**
  ```text
  /spawn
  ```

---

## Quản Lý Điểm Nhà (Home)

Bạn có thể lưu các vị trí sinh tồn cá nhân (như căn nhà, trang trại, khu mỏ...) để quay lại nhanh chóng bất kỳ lúc nào.

* **Lưu vị trí nhà hiện tại:**
  ```text
  /sethome [tên-nhà]
  ```
  *Ví dụ:* `/sethome` (lưu điểm nhà mặc định) hoặc `/sethome nhatro`

* **Dịch chuyển về nhà đã lưu:**
  ```text
  /home [tên-nhà]
  ```
  *Ví dụ:* `/home` hoặc `/home nhatro`

* **Xóa điểm nhà đã lưu:**
  ```text
  /delhome <tên-nhà>
  ```

---

## Yêu Cầu Dịch Chuyển Đến Người Chơi (TPA)

* **Xin dịch chuyển tới người chơi khác:**
  ```text
  /tpa <tên-người-chơi>
  ```

* **Mời người chơi khác dịch chuyển tới vị trí của mình:**
  ```text
  /tpahere <tên-người-chơi>
  ```

* **Phản hồi yêu cầu dịch chuyển:**
  ```text
  /tpaccept   # Đồng ý dịch chuyển
  /tpdeny     # Từ chối dịch chuyển
  ```
