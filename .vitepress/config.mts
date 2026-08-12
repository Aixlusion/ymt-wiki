import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Yamateeee Wiki",
  description: "Wiki Hướng Dẫn Dành Cho Thị Trấn Yamateeee",
  srcDir: 'docs',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Trang Chủ', link: '/' },
      { text: 'Bắt Đầu', link: '/bat-dau/' },
      { text: 'Kinh Tế', link: '/kinh-te/' },
      { text: 'Bảo Vệ Tài Sản', link: '/bao-ve-tai-san/' },
      { text: 'Gameplay', link: '/gameplay/' },
      { text: 'Giao Tiếp', link: '/giao-tiep/' },
      { text: 'Bedrock', link: '/bedrock/' },
      { text: 'Quy Định & Tiện Ích', link: '/quy-dinh/' }
    ],

    sidebar: {
      '/bat-dau/': [
        {
          text: 'Bắt Đầu',
          items: [
            { text: 'Tổng Quan', link: '/bat-dau/' },
            { text: 'Đăng Nhập & Tài Khoản', link: '/bat-dau/dang-nhap' },
            { text: 'Lệnh Cơ Bản & Di Chuyển', link: '/bat-dau/lenh-co-ban' },
            { text: 'Thay Đổi Skin', link: '/bat-dau/thay-doi-skin' }
          ]
        }
      ],
      '/kinh-te/': [
        {
          text: 'Kinh Tế & Dịch Chuyển',
          items: [
            { text: 'Tổng Quan', link: '/kinh-te/' },
            { text: 'Ví Tiền & Chuyển Tiền', link: '/kinh-te/tien-te-giao-dich' },
            { text: 'Cửa Hàng Hệ Thống', link: '/kinh-te/cua-hang-server' },
            { text: 'Cửa Hàng Rương Cá Nhân', link: '/kinh-te/cua-hang-ruong' },
            { text: 'Chợ Đấu Giá', link: '/kinh-te/cho-dau-gia' },
            { text: 'Dịch Chuyển Sinh Tồn', link: '/kinh-te/dich-chuyen-sinh-ton' }
          ]
        }
      ],
      '/bao-ve-tai-san/': [
        {
          text: 'Bảo Vệ Tài Sản',
          items: [
            { text: 'Tổng Quan', link: '/bao-ve-tai-san/' },
            { text: 'Tạo & Quản Lý Claim Đất', link: '/bao-ve-tai-san/tao-claim-dat' },
            { text: 'Phân Quyền Người Chơi', link: '/bao-ve-tai-san/phan-quuyen-tin-thuong' },
            { text: 'Soi Nhật Ký Tương Tác', link: '/bao-ve-tai-san/nhat-ky-kiem-tra' }
          ]
        }
      ],
      '/gameplay/': [
        {
          text: 'Gameplay & Tiện Ích',
          items: [
            { text: 'Tổng Quan', link: '/gameplay/' },
            { text: 'Balo Cá Nhân', link: '/gameplay/ba-lo-ca-nhan' },
            { text: 'Đào Quặng Hàng Loạt', link: '/gameplay/dao-quang-theo-chum' },
            { text: 'Câu Cá Giải Đấu', link: '/gameplay/cau-ca-giai-dau' },
            { text: 'Giao Dịch Dân Làng & Công Thức', link: '/gameplay/giao-dich-dan-lang' }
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
          text: 'Quy Định & Tiện Ích Khác',
          items: [
            { text: 'Tổng Quan', link: '/quy-dinh/' },
            { text: 'Luật Bảo Vệ Thị Trấn', link: '/quy-dinh/luat-server' },
            { text: 'Hệ Thống Chống Gian Lận', link: '/quy-dinh/chong-gian-lan' },
            { text: 'Giao Dịch, Đội Nhóm & Tư Thế', link: '/quy-dinh/giao-dich-doi-nhom-tien-ich' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ]
  }
})

