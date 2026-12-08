<script setup>
const ingot = { icon: '/items/cerralum_ingot.png', label: 'Phôi Cerralum' }
const raw = { icon: '/items/cerralum_raw.png', label: 'Quặng Cerralum Thô' }
const stick = { icon: '/items/stick.png', label: 'Gậy Gỗ' }
const coal = { icon: '/items/coal.png', label: 'Than Đá' }
</script>

# Trang Bị Cerralum

<ItemInfobox
  title="Bộ Cerralum Cường Hóa"
  icon="/items/cerralum_sword_enhanced.png"
  rarity="rare"
  rarity-text="Bậc II"
  subtitle="Trang bị chủ lực giữa Kim Cương và Netherite"
  :rows="[
    { label: 'Nguyên liệu', value: 'Phôi Cerralum' },
    { label: 'Cấp cường hóa', value: '+0 đến +10' },
    { label: 'Ô ngọc', value: '1 sẵn có (tối đa 2)' },
    { label: 'Nơi nâng cấp', value: '/thoren' }
  ]"
/>

Cerralum là dòng hợp kim nằm giữa **Kim Cương** và **Netherite**. Bạn đào <ItemIcon src="/items/cerralum_raw.png" label="Quặng Cerralum Thô" />, nung thành <ItemIcon src="/items/cerralum_ingot.png" label="Phôi Cerralum" /> rồi rèn thành trang bị.

Bộ Cerralum có 2 bậc rõ ràng:

- **Cerralum Tiêu Chuẩn (Phôi):** Rèn trực tiếp trên bàn chế tạo, mạnh hơn Kim Cương khoảng 10-15% và nhận ngẫu nhiên phẩm chất từ F đến SS.
- **Cerralum Cường Hóa (+0 đến +10):** Mang bản tiêu chuẩn vào tab **Thức Tỉnh** trong `/thoren` để mở khóa chỉ số chiến đấu, ô khảm ngọc và cường hóa lên +10.

::: tip Mẹo tiết kiệm tiền khi Thức Tỉnh
Nếu món Cerralum Tiêu Chuẩn đạt phẩm chất **A**, **S** hoặc **SS**, bạn được giảm lần lượt **15%**, **30%** hoặc **50%** phí tiền mặt khi Thức Tỉnh lên +0.
:::

<div class="ymt-clearfix"></div>

## Công Thức Chế Tạo

<div class="ymt-recipe-grid-wrap">
  <CraftingGrid
    title="Nung Phôi Cerralum"
    type="smelting"
    :input="raw"
    :fuel="coal"
    :result="ingot"
  />
  <CraftingGrid
    title="Kiếm Cerralum"
    :grid="[null, ingot, null, null, ingot, null, null, stick, null]"
    :result="{ icon: '/items/cerralum_sword.png', label: 'Kiếm Cerralum' }"
  />
  <CraftingGrid
    title="Cuốc Cerralum"
    :grid="[ingot, ingot, ingot, null, stick, null, null, stick, null]"
    :result="{ icon: '/items/cerralum_pickaxe.png', label: 'Cuốc Cerralum' }"
  />
  <CraftingGrid
    title="Giáp Ngực Cerralum"
    :grid="[ingot, null, ingot, ingot, ingot, ingot, ingot, ingot, ingot]"
    :result="{ icon: '/items/cerralum_chestplate.png', label: 'Giáp Ngực Cerralum' }"
  />
</div>

## Danh Sách 9 Món Cerralum Cường Hóa

| Trang Bị | Loại | Chỉ Số Tại +0 | Độ Bền | Ô Ngọc Mặc Định |
| :--- | :--- | :--- | :---: | :--- |
| <ItemIcon src="/items/cerralum_sword_enhanced.png" label="Kiếm Cerralum Cường Hóa" /> | Kiếm | 9.0 ST, 1.6 Tốc đánh, +8% Chí mạng, +6% ST Kỹ năng | 2,100 | 1 Ô Ngọc Công |
| <ItemIcon src="/items/cerralum_greatsword.png" label="Đại Kiếm Cerralum Cường Hóa" /> | Trọng kiếm | 11.5 ST, 1.1 Tốc đánh, +10% Chí mạng, +20% ST Chí mạng | 2,300 | 1 Ô Ngọc Công |
| <ItemIcon src="/items/cerralum_axe_enhanced.png" label="Rìu Cerralum Cường Hóa" /> | Rìu | 11.5 ST, 1.0 Tốc đánh, +3% Hút máu | 2,100 | 1 Ô Ngọc Công |
| <ItemIcon src="/items/cerralum_bow.png" label="Cung Cerralum Cường Hóa" /> | Cung | 8.5 ST, +10% Chí mạng, +6% ST Kỹ năng | 1,800 | 1 Ô Ngọc Công |
| <ItemIcon src="/items/cerralum_pickaxe_enhanced.png" label="Cuốc Cerralum Cường Hóa" /> | Công cụ | 6.5 ST, 1.2 Tốc đánh | 2,100 | Không |
| <ItemIcon src="/items/cerralum_helmet_enhanced.png" label="Mũ Cerralum Cường Hóa" /> | Giáp đầu | 3.8 Giáp, 2.6 Độ cứng, +3 Máu, +3% Kháng phép | 480 | 1 Ô Ngọc Thủ |
| <ItemIcon src="/items/cerralum_chestplate_enhanced.png" label="Giáp Ngực Cerralum Cường Hóa" /> | Giáp ngực | 10.2 Giáp, 2.6 Độ cứng, +6 Máu, +5% Kháng phép | 690 | 1 Ô Ngọc Thủ |
| <ItemIcon src="/items/cerralum_leggings_enhanced.png" label="Quần Cerralum Cường Hóa" /> | Quần giáp | 7.7 Giáp, 2.6 Độ cứng, +5 Máu, +4% Kháng phép | 640 | 1 Ô Ngọc Thủ |
| <ItemIcon src="/items/cerralum_boots_enhanced.png" label="Ủng Cerralum Cường Hóa" /> | Ủng giáp | 3.8 Giáp, 2.6 Độ cứng, +3 Máu, +3% Kháng phép | 560 | 1 Ô Ngọc Thủ |

## So Sánh Chỉ Số Theo Cấp Cường Hóa

Mỗi cấp cường hóa tăng thêm `+0.5` Sát thương vật lý, `+0.5%` Sát thương kỹ năng (với vũ khí), và `+0.1` Giáp, `+0.2` Độ cứng giáp, `+0.5` Máu tối đa cho mỗi món giáp:

| Mốc Trang Bị | Kiếm (Sát Thương) | Full 4 Món Giáp (Giáp / Độ Cứng) | Full 4 Món Giáp (Máu Cộng Thêm) |
| :--- | :---: | :---: | :---: |
| Kim Cương thường | 7.0 | 20.0 / 8.0 | +0 |
| Cerralum Cường Hóa +0 | 9.0 | 25.5 / 10.4 | +17.0 |
| Cerralum Cường Hóa +5 | 11.5 | 27.5 / 14.4 | +27.0 |
| Cerralum Cường Hóa +10 | 14.0 | 29.5 / 18.4 | +37.0 |

Xem tiếp: [Hướng dẫn Cường Hóa, Khảm Ngọc & Sửa Chữa tại Lò Rèn](/rpg/lo-ren).
