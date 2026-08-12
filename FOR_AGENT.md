# Skill: Anti-AI-Slop cho nội dung wiki plugin

## Định nghĩa "AI slop" trong context này
Nội dung bị coi là slop nếu rơi vào bất kỳ điều nào sau:
- Mô tả tính năng bằng câu chung chung không kiểm chứng được ("giúp quản lý server hiệu quả hơn",
  "tăng trải nghiệm người chơi") thay vì nói đúng plugin làm gì, lệnh gì, kết quả cụ thể ra sao.
- Liệt kê lệnh/permission mà không xác nhận từ docs thật — bịa cú pháp lệnh là lỗi nghiêm trọng
  nhất vì người chơi sẽ gõ sai theo.
- Cấu trúc mọi section giống hệt nhau bất kể plugin đơn giản hay phức tạp (ép plugin 1-lệnh vào
  khung "Tổng quan / Cách dùng / Mẹo / Câu hỏi thường gặp" đầy đủ 4 mục cho có).
- Câu mở đầu kiểu filler ("Trong thế giới Minecraft ngày nay...", "X là một trong những plugin...").
- Trả lời "tính năng nổi bật" bằng cách liệt kê lại tên các sub-feature mà không giải thích nó
  nghĩa là gì với người chơi thường (không phải admin).

## Quy trình bắt buộc cho MỖI plugin trước khi viết
1. Web search tên plugin + "documentation" hoặc "wiki" để tìm docs chính thức (SpigotMC page,
   GitHub wiki, hoặcdedicated docs site như polymart/modrinth).
2. Fetch trang docs thật, đọc phần **Commands** và **Permissions** nếu có — copy chính xác cú
   pháp lệnh, không tự suy diễn từ tên plugin.
3. Nếu không tìm được docs chính thức (plugin quá nhỏ/riêng tư, hoặc là công cụ admin không có
   lệnh cho người chơi) → **không bịa nội dung**. Viết section ngắn dựa trên những gì chắc chắn
   (VD "đây là công cụ chống gian lận phía server, người chơi không cần thao tác gì"), hoặc bỏ
   qua hẳn nếu plugin hoàn toàn không liên quan tới trải nghiệm người chơi (anti-cheat nội bộ,
   dev tool như ProtocolLib, packetevents).
4. Với mỗi claim viết ra (VD "phí X là 5%"), nếu không lấy được số thật từ config server (bạn
   không có quyền đọc config server thật), viết placeholder rõ ràng dạng `[CẦN ĐIỀN: mức phí thật
   theo config server]` — **không tự chế số** rồi viết như thật.

## Nguyên tắc viết cho người chơi (không phải viết lại doc cho admin)
- Mỗi section trả lời đúng 1 câu hỏi: **"Plugin này ảnh hưởng gì tới việc tôi chơi game?"**
  Không dịch lại toàn bộ tính năng admin-side (config option, event hook...) — cái đó người chơi
  không cần biết.
- Độ dài tỉ lệ với mức độ người chơi tương tác: QuickShop/AuctionHouse cần section dài, trong khi
  GrimAC/RaycastedAntiESP (anti-cheat nội bộ) chỉ cần 1-2 câu giải thích "sao đôi khi bị kick/warn".
- Ví dụ lệnh phải là lệnh **thật sự dùng được trên server này** — nếu plugin cho phép admin đổi
  alias lệnh, ghi chú "nếu lệnh không hoạt động, hỏi admin lệnh đã đổi thành gì".
- Giọng văn: thân thiện, ngắn gọn, không PR plugin ("plugin tuyệt vời này sẽ..."). Viết như đang
  giải thích cho bạn mới join, không phải viết marketing copy.

## Review checklist trước khi coi 1 section là xong
- [ ] Mọi lệnh trong section đã đối chiếu với docs thật (có ghi nguồn agent đã fetch, không phải
      từ trí nhớ).
- [ ] Không còn câu filler/mở đầu chung chung.
- [ ] Không có số liệu/phí bịa — chỗ nào chưa chắc phải có placeholder `[CẦN ĐIỀN]`.
- [ ] Độ dài hợp lý với mức độ quan trọng của plugin với người chơi, không đều tay cho có.
- [ ] Đọc thử như một người chơi mới hoàn toàn — có hiểu được không, có cần biết thêm gì không.

---

# Prompt giao việc cho agent (đưa nguyên phần dưới đây)

Bạn đang viết nội dung wiki (VitePress, thư mục `docs/`) cho server Minecraft, dựa trên danh sách
plugin dưới đây. Trước khi viết bất kỳ section nào, đọc kỹ skill **Anti-AI-Slop** ở trên và áp
dụng nghiêm ngặt — đây là yêu cầu quan trọng nhất của task này, quan trọng hơn viết nhanh hay viết
dài.

**Cách làm việc**: xử lý plugin theo từng nhóm nhỏ (5-8 plugin/lần), không làm hết 62 plugin trong
1 lượt — sau mỗi nhóm, dừng lại báo cáo ngắn gọn: đã viết section nào, section nào thiếu docs phải
đánh dấu `[CẦN ĐIỀN]`, section nào quyết định bỏ qua vì không liên quan người chơi.

## Cấu trúc thư mục đề xuất
```
docs/
  bat-dau/           # AuthMe, AuthMePE, MiniMOTD, EssentialsSpawn
  kinh-te/           # QuickShop-Hikari, AuctionHouse, EconomyShopGUI-Premium, PayBot, Vault (giải thích chung)
  bao-ve-tai-san/    # GriefPrevention, CoreProtect (chỉ phần liên quan người chơi: cách claim đất)
  gameplay/          # Minepacks, Veinminer, EvenMoreFish, BreweryX, Craftorithm, ItemTag, Shopkeepers
  giao-tiep/         # DiscordSRV (cách link Discord), voicechat (cách cài mod client)
  bedrock/           # Geyser-Spigot, Floodgate, BedrockSkinRestorer, ViaBackwards, ViaVersion —
                      # riêng nhóm này giải thích khác biệt Java/Bedrock control, cách connect
  quy-dinh/          # GrimAC, RaycastedAntiESP, LibertyBans, Maintenance — giải thích ngắn gọn tại
                      # sao đôi khi bị kick/warn, không dịch nguyên docs anti-cheat
  admin-only-skip/   # ProtocolLib, packetevents, InvSeePlusPlus*, PlaceholderAPI, FastAsyncWorldEdit,
                      # WorldEditSUI, DeluxeMenus, DecentHolograms, Chunky, ItemEdit, TreeFalls,
                      # ItemTag, Simple_RTP(gộp vào kinh-te nếu có phí), GSit, PlayerParticles,
                      # AxGraves/AxTrade/AxVaults — liệt kê nhanh lý do bỏ qua hoặc gộp vào section
                      # khác nếu có ảnh hưởng gián tiếp tới người chơi (VD PlayerParticles nên có
                      # section ngắn nếu người chơi tự chọn được particle)
```
(Danh sách phân nhóm trên là gợi ý — agent tự điều chỉnh nếu fetch docs thấy plugin nào không khớp
nhóm dự kiến, VD nếu AxVaults hoá ra có lệnh cho người chơi thì đừng bỏ qua.)

## Danh sách 62 plugin cần xử lý

**Paper (12)**: BedrockSkinRestorer, EconomyShopGUI-Premium, FancyNpcs, Minepacks, MiniMOTD, Nexo,
ProtocolLib, TreeFalls, Typewriter, Veinminer, Veinminer_Enchantment, Worlds

**Bukkit (50)**: AuctionHouse, AuthMe, AuthMePE, AxGraves, AxiomPaper, AxTrade, BetterTeams,
BreweryX, Chunky, CoreProtect, Craftorithm, DecentHolograms, DeluxeMenus, DiscordSRV, Essentials,
EssentialsChat, EssentialsSpawn, EvenMoreFish, FastAsyncWorldEdit, floodgate, Geyser-Spigot,
GriefPrevention, GrimAC, GSit, InventoryRollbackPlus, InvSeePlusPlus, InvSeePlusPlus_Clear,
InvSeePlusPlus_Give, ItemEdit, ItemTag, LibertyBans, LuckPerms, Maintenance, packetevents, PayBot,
PlaceholderAPI, PlayerParticles, QuickShop-Hikari, RaycastedAntiESP, Shopkeepers, Simple_RTP,
SimpleTpa, SkinsRestorer, TAB, Vault, ViaBackwards, ViaVersion, voicechat, WorldEditSUI, WorldGuard

**Ghi chú riêng cho một số plugin** (đã thảo luận trước, ưu tiên xử lý đúng theo quyết định đã có,
không viết chung chung):
- Minepacks: backpack size cố định 4x9 (`backpack.size.4`) cho mọi người chơi, không phân tier
  theo subscription — ghi rõ trong section, đừng viết kiểu "size tuỳ rank".
- AxVaults: đã bị gỡ khỏi server (trùng chức năng Minepacks) — **không viết section cho plugin
  này**, nếu thấy tên trong docs cũ thì bỏ qua.
- Simple_RTP / SimpleTpa / EssentialsX `/back`: các lệnh này có phí (đã bàn ở phần kinh tế server
  trước đó) — nếu viết section kinh tế, ghi `[CẦN ĐIỀN: mức phí thật theo config hiện tại]` thay vì
  đoán lại số đã thảo luận trong chat (số cũ chỉ là đề xuất, chưa chắc admin đã áp dụng y hệt).

## Khi hoàn thành mỗi nhóm nhỏ
Chạy qua review checklist trong skill, tự sửa nếu thấy vi phạm, rồi mới báo cáo cho user là nhóm
đó xong.