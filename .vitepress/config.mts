import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Yamateeee Wiki",
  description: "Cẩm Nang Sinh Tồn & Phiêu Lưu Tại Thị Trấn Yamateeee",
  srcDir: 'docs',
  lang: 'vi-VN',
  themeConfig: {
    nav: [
      { text: 'Trang Chủ', link: '/' },
      { text: 'Bắt Đầu', link: '/bat-dau/' },
      { text: 'RPG & Lò Rèn', link: '/rpg/' },
      { text: 'Kinh Tế & Rank', link: '/kinh-te/' },
      { text: 'Gameplay', link: '/gameplay/' },
      { text: 'Bảo Vệ Đất', link: '/bao-ve-tai-san/' },
      { text: 'Bedrock', link: '/bedrock/' },
      { text: 'Quy Định', link: '/quy-dinh/' }
    ],

    sidebar: {
      '/bat-dau/': [
        {
          text: 'Bắt Đầu',
          items: [
            { text: 'Tổng Quan & Nhiệm Vụ Tân Thủ', link: '/bat-dau/' },
            { text: 'Đăng Nhập & Tài Khoản', link: '/bat-dau/dang-nhap' },
            { text: 'Lệnh Cơ Bản & Di Chuyển', link: '/bat-dau/lenh-co-ban' },
            { text: 'Thay Đổi Skin', link: '/bat-dau/thay-doi-skin' }
          ]
        }
      ],
      '/rpg/': [
        {
          text: 'Hệ Thống RPG & Lò Rèn',
          items: [
            { text: 'Tổng Quan Tiến Trình RPG', link: '/rpg/' },
            { text: 'Trang Bị Cerralum', link: '/rpg/cerralum' },
            { text: 'Lò Rèn (/thoren)', link: '/rpg/lo-ren' },
            { text: 'Kỹ Năng & Chỉ Số', link: '/rpg/ky-nang' }
          ]
        }
      ],
      '/kinh-te/': [
        {
          text: 'Kinh Tế, Nghề & Rank',
          items: [
            { text: 'Tổng Quan Kinh Tế', link: '/kinh-te/' },
            { text: 'Tiền Tệ & Giao Dịch', link: '/kinh-te/tien-te-giao-dich' },
            { text: 'Hệ Thống Rank & Astrelle', link: '/kinh-te/rank-va-astrelle' },
            { text: 'Hệ Thống Nghề Nghiệp', link: '/kinh-te/nghe-nghiep' },
            { text: 'Giao Thương, Chợ & Cửa Hàng', link: '/kinh-te/giao-thuong' },
            { text: 'Dịch Chuyển Sinh Tồn', link: '/kinh-te/dich-chuyen-sinh-ton' }
          ]
        }
      ],
      '/bao-ve-tai-san/': [
        {
          text: 'Bảo Vệ Tài Sản',
          items: [
            { text: 'Tổng Quan', link: '/bao-ve-tai-san/' },
            { text: 'Tạo & Quản Lý Vùng Đất', link: '/bao-ve-tai-san/tao-claim-dat' },
            { text: 'Phân Quyền Người Chơi', link: '/bao-ve-tai-san/phan-quuyen-tin-thuong' },
            { text: 'Soi Nhật Ký Tương Tác', link: '/bao-ve-tai-san/nhat-ky-kiem-tra' }
          ]
        }
      ],
      '/gameplay/': [
        {
          text: 'Gameplay & Hoạt Động',
          items: [
            { text: 'Tổng Quan', link: '/gameplay/' },
            { text: 'Kho Đồ Cá Nhân (/bp)', link: '/gameplay/ba-lo-ca-nhan' },
            { text: 'Câu Cá & Nhật Ký Loài Cá', link: '/gameplay/cau-ca-giai-dau' },
            { text: 'Đào Quặng & Chặt Cây Hàng Loạt', link: '/gameplay/dao-quang-theo-chum' },
            { text: 'Công Thức Chế Tạo & Dân Làng', link: '/gameplay/giao-dich-dan-lang' }
          ]
        }
      ],
      '/giao-tiep/': [
        {
          text: 'Giao Tiếp & Giọng Nói',
          items: [
            { text: 'Tổng Quan', link: '/giao-tiep/' },
            { text: 'Chat Giọng Nói Trong Game', link: '/giao-tiep/chat-giong-noi' }
          ]
        }
      ],
      '/bedrock/': [
        {
          text: 'Bedrock & Đa Nền Tảng',
          items: [
            { text: 'Tổng Quan', link: '/bedrock/' },
            { text: 'Hướng Dẫn Kết Nối Bedrock', link: '/bedrock/ket-noi-bedrock' },
            { text: 'Khác Biệt Điều Khiển & Giao Diện', link: '/bedrock/dieu-khien-khac-biet' }
          ]
        }
      ],
      '/quy-dinh/': [
        {
          text: 'Quy Định & Tiện Ích',
          items: [
            { text: 'Tổng Quan', link: '/quy-dinh/' },
            { text: 'Luật Bảo Vệ Thị Trấn', link: '/quy-dinh/luat-server' },
            { text: 'Hệ Thống Bảo Vệ Công Bằng', link: '/quy-dinh/chong-gian-lan' },
            { text: 'Giao Dịch, Đội Nhóm & Tư Thế', link: '/quy-dinh/giao-dich-doi-nhom-tien-ich' }
          ]
        }
      ]
    },

    search: {
      provider: 'local'
    },

    outline: {
      label: 'Mục lục'
    },

    docFooter: {
      prev: 'Trang trước',
      next: 'Trang tiếp theo'
    }
  }
})
