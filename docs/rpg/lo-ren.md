# Lò Rèn

<ItemInfobox
  title="Lò Rèn Thị Trấn"
  icon="/items/upgrade_stone_basic.png"
  rarity="epic"
  rarity-text="Trung tâm rèn"
  subtitle="Mở ở bất cứ đâu bằng lệnh /thoren"
  :rows="[
    { label: 'Lệnh mở', value: '/thoren' },
    { label: 'Lệnh phụ', value: '/cuonghoa, /blacksmith' },
    { label: 'Số chức năng', value: '6 tab' },
    { label: 'Thao tác nhanh', value: 'Hỗ trợ Shift + Click' }
  ]"
/>

Lò Rèn tập trung toàn bộ quy trình nâng cấp trang bị: đúc phẩm chất, thức tỉnh, cường hóa +1 đến +10, đục lỗ khảm ngọc, sửa chữa và mua nguyên liệu cơ bản.

<div class="ymt-clearfix"></div>

## 1. Đúc Phẩm Chất (SS đến F)

Mọi vũ khí, giáp và công cụ chưa thức tỉnh (kể cả [Cerralum Tiêu Chuẩn](/rpg/cerralum)) đều nhận ngẫu nhiên 1 bậc phẩm chất khi chế tạo. Vào tab **Phẩm Chất** để đúc lại bằng tiền mặt ($30 đến $250 tùy chất liệu).

| Phẩm Chất | Hiệu Ứng Chỉ Số | Tỷ Lệ Rơi | Giảm Phí Thức Tỉnh |
| :--- | :---: | :---: | :---: |
| SS | +18% | 2% | Giảm 50% |
| S | +10% | 6% | Giảm 30% |
| A | +5% | 18% | Giảm 15% |
| B | 0% (chuẩn) | 40% | Không |
| C | -2% | 20% | Không |
| D | -4% | 8% | Không |
| E | -7% | 4% | Không |
| F | -10% | 2% | Không |

## 2. Thức Tỉnh (+0)

Đổi trang bị Cerralum Tiêu Chuẩn sang Cerralum Cường Hóa +0 để mở khóa cường hóa và ô ngọc.

- **Nguyên liệu:** 2 <ItemIcon src="/items/upgrade_stone_basic.png" label="Đá Cường Hóa Cơ Bản" />
- **Phí tiền mặt:** $500 (tự động giảm nếu món phôi có phẩm chất A, S hoặc SS).

## 3. Bảng Chi Tiết Cường Hóa (+1 đến +10)

| Mốc Lên Cấp | Tỷ Lệ | Phí Tiền | Nguyên Liệu Cần | Khi Thất Bại |
| :---: | :---: | :---: | :--- | :--- |
| +0 → +1 | 100% | $100 | 1 Đá Cường Hóa Cơ Bản | Không thất bại |
| +1 → +2 | 100% | $150 | 1 Đá Cường Hóa Cơ Bản | Không thất bại |
| +2 → +3 | 100% | $250 | 2 Đá Cường Hóa Cơ Bản | Không thất bại |
| +3 → +4 | 75% | $400 | 1 Đá Cường Hóa Cao Cấp | Giữ nguyên cấp |
| +4 → +5 | 65% | $550 | 1 Đá Cường Hóa Cao Cấp | Giữ nguyên cấp |
| +5 → +6 | 55% | $750 | 2 Đá Cường Hóa Cao Cấp | Giữ nguyên cấp |
| +6 → +7 | 45% | $1,000 | 2 Đá Cường Hóa Cao Cấp | Giữ nguyên cấp |
| +7 → +8 | 30% | $1,500 | 1 Đá Cường Hóa Thượng Hạng | Rớt 1 cấp (trừ khi có Bùa) |
| +8 → +9 | 22% | $2,200 | 2 Đá Cường Hóa Thượng Hạng | Rớt 1 cấp (trừ khi có Bùa) |
| +9 → +10 | 15% | $3,000 | 2 Đá Cường Hóa Thượng Hạng | Rớt 1 cấp (trừ khi có Bùa) |

::: warning Bảo vệ mốc +8 đến +10
Từ +8 trở lên, đập trượt sẽ bị **rớt 1 cấp**. Hãy đặt <ItemIcon src="/items/protection_charm.png" label="Bùa Bảo Hộ" /> vào ô bên phải trong tab Cường Hóa; nếu thất bại, bùa sẽ tiêu hao thay vì tụt cấp đồ.
:::

## 4. Ngọc & Đục Lỗ

Mỗi món đã thức tỉnh có sẵn 1 Ô Ngọc và mở tối đa 2 ô:

- **Đục thêm ô ngọc:** $1,200/ô (tự nhận hệ Công cho vũ khí, hệ Thủ cho giáp).
- **Khảm ngọc:** $200/lần trong tab Ngọc & Lỗ (hoặc kéo thả trực tiếp trong túi đồ).
- **Tháo ngọc an toàn:** $600/lần, gỡ viên ngọc gần nhất trả nguyên vẹn về túi và giữ lại ô trống.

| Tên Ngọc | Hệ | Chỉ Số Cộng Thêm | Cách Kiếm |
| :--- | :---: | :--- | :--- |
| Ngọc Cường Lực | Công | +1.2 Sát thương vật lý | Cửa Hàng `/thoren` ($1,500), Boss |
| Ngọc Chí Mạng | Công | +4% Tỷ lệ chí mạng, +8% ST chí mạng | Boss, Sự kiện, `/ah` |
| Ngọc Kỹ Năng | Công | +5% Sát thương kỹ năng | Boss, Sự kiện, `/ah` |
| Ngọc Hút Máu | Công | +1.5% Hút máu | Boss, Sự kiện, `/ah` |
| Ngọc Sinh Mệnh | Thủ | +2.5 Máu tối đa | Cửa Hàng `/thoren` ($1,500), Boss |
| Ngọc Kháng Phép | Thủ | +2.5% Kháng phép, +0.5 Giáp | Câu cá Thần Thoại, Boss, `/ah` |

## 5. Sửa Chữa Trang Bị

Sửa 100% độ bền mà không mất cấp cường hóa hay ngọc đã khảm. Phí tính bằng **15% giá trị món đồ × tỷ lệ hư hỏng** (tối thiểu $15):

| Trang Bị Mẫu | Hư Hỏng 50% | Hư Hỏng 100% |
| :--- | :---: | :---: |
| Đồ thường / Kim Cương | $23 | $45 |
| Cerralum Cường Hóa +0 | $75 | $150 |
| Cerralum Cường Hóa +5 | $188 | $375 |
| Cerralum Cường Hóa +10 | $300 | $600 |

## Hỏi Đáp Nhanh

**Bỏ nhầm đồ vào Lò Rèn rồi bấm ESC đóng menu có mất đồ không?**
Không. Mọi món đặt trong ô rèn hoặc ô bùa/ngọc tự động trả về túi đồ (hoặc rơi ngay dưới chân nếu túi đầy).

**Có khảm Ngọc Công vào Giáp được không?**
Không. Hệ thống sẽ chặn lại và không trừ tiền nếu loại ngọc không khớp với hệ Ô Ngọc của trang bị.
