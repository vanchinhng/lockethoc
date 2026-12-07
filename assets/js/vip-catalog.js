/*
 * Danh mục VIP Filter (lấy từ trang quản trị đại lý khunganh.nodns.vn/pro#catalog, ngày 07/12/2026).
 * Đã áp các tùy chỉnh trong trang quản trị: ẩn "Trúng Thưởng Vui Vẻ", "Thẻ Vui Mỗi Ngày", "Photobooth 3 Ảnh".
 *
 * Mỗi danh mục: { id, name, tags, items: [[tên, ảnh, ai(1/0)], ...] }
 * Ảnh viết tắt:  "a:xxx" = https://img.nodns.vn/asset/xxx
 *                "u:xxx" = https://img.nodns.vn/uploads/filters/icons_v2/xxx
 *                "l:xxx" = https://cdn.locket-dio.com/v1/filter_icons/xxx.png
 *                "f:xxx" = https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@latest/assets/xxx
 */
// Danh sách idol dùng chung cho 2 bộ "Chụp Cùng Idol" và "Ghép Ảnh Cùng Idol": [tên, file ảnh trong img.nodns.vn/asset/idol_*.png]
const VIP_IDOLS = [
  ['🎲 Ngẫu Nhiên 103 Idol','sontungmtp'],['Sơn Tùng M-TP','sontungmtp'],['HIEUTHUHAI','hieuthuhai'],['Độ Mixi','mixigaming'],
  ['Trường Con Nam Định','truongconnamdinh'],['Lê Dương Bảo Lâm','leduongbaolam'],['Lê Tuấn Khang','letuankhang'],['ViruSs','viruss'],
  ['Pháo','phaonorthside'],['Ngọc Kem','ngockem'],['Quang Linh Vlogs','quanglinhvlogs'],['Hằng Du Mục','hangdumuc'],
  ['Hoa Hậu Thùy Tiên','tienng12'],['Jack - J97','iamjack1997'],['Trấn Thành','tranthanh.official'],['Phạm Thoại','phamthoai'],
  ['Võ Hà Linh','vohalinh'],['Xoài Non','xoainon'],['Negav','negav'],['Bà Phương Hằng','baphuonghang'],['Khá Bảnh','khabanh'],
  ['MisThy','misthy'],['Xemesis','xemesis'],['PewPew','pewpew'],['Cris Phan','crisphan'],['Linh Ngọc Đàm','linhngocdam'],
  ['Lê Bống','lebong'],['Ciin (Bùi Thảo Ly)','ciin'],['Tun Phạm','tunpham'],['Khoai Lang Thang','khoailangthang'],['Châu Bùi','chaubui'],
  ['Diệp Lâm Anh','dieplamanh'],['Ngọc Trinh','ngoctrinh'],['Quang Hùng MasterD','quanghungmasterd'],['Dương Domic','duongdomic'],
  ['RHYDER','rhyder'],['SOOBIN','soobin.hoangson'],['tlinh','tlinh'],['MCK','rptmck'],['Wren Evans','wrenevans'],['Low G','lowg'],
  ['HURRYKNG','hurrykng'],['Captain Boy','captainboy'],['Bùi Trường Linh','buitruonglinh'],['Hòa Minzy','hoaminzy_rose'],
  ['Phương Mỹ Chi','phuongmychi'],['AMEE','ameemee_m'],['Miu Lê','miuleofficial'],['MONO','mono.vietnam'],['Chi Pu','chipupu'],
  ['Vũ.','toilavu'],['Hương Giang','huonggiang'],['Phương Anh Đào','phuonganhdao'],['Tuấn Trần','tuantran'],['Kaity Nguyễn','kaitynguyen'],
  ['Huấn Hoa Hồng','huanhoahong'],['Lộc Fuho','locfuho'],['Tiến Bịp','tienbip'],['GigaChad','gigachad'],['Chó Cheems / Doge','dogememe'],
  ['Pepe Ếch Xanh','pepefrog'],['Capybara Bộ Trưởng','capybara'],['Labubu','labubu'],['Mèo Pop Cat','popcat'],
  ['Harold Cười Đau Khổ','hidepainharold'],['Elon Musk','elonmusk'],['Donald Trump','donaldtrump'],['IShowSpeed','ishowspeed'],
  ['MrBeast','mrbeast'],['Khaby Lame','khabylame'],['Kai Cenat','kaicenat'],['PewDiePie','pewdiepie'],['Billie Eilish','billieeilish'],
  ['Taylor Swift','taylorswift'],['Tom Holland','tomholland'],['Triệu Lộ Tư','trieulotu'],['Gojo Satoru','gojosatoru'],
  ['Luffy (One Piece)','luffy'],['Naruto Uzumaki','naruto'],['Doraemon','doraemon'],['Shin Cậu Bé Bút Chì','shincau'],
  ['Conan Edogawa','conan'],['Spider-Man','spiderman'],['Iron Man','ironman'],['Deadpool','deadpool'],['Wednesday Addams','wednesday'],
  ['Búp Bê Squid Game','squidgame'],['Jinx (Arcane)','jinx'],['Kuromi','kuromi'],['Loopy Hải Ly Hồng','loopy'],['Tôn Ngộ Không','tonngokhong'],
  ['JENNIE','jennierubyjane'],['ROSÉ','roses_are_rosie'],['LISA','lalalalisa_m'],['Jungkook','jungkook.97'],['G-Dragon','xxxibgdrgn'],
  ['Karina (aespa)','katarinabluu'],['Winter (aespa)','imwinter'],['Jang Won-young','for_everyoung10'],['Hanni (NewJeans)','hanni_nj'],
  ['Cha Eun-woo','eunwo.o_c'],['Kim Soo-hyun','soohyun_k216'],['Han So-hee','xeesoxee'],['Byeon Woo-seok','byeonwooseok']
].map(([n, f]) => [n, 'a:idol_' + f + '.png', 0]);

window.VIP_CATALOG = [
  { id:'idol_selfie', name:'🌟 Chụp Cùng Idol', tags:['idol'], items:VIP_IDOLS,
    note:'Chụp chung với hơn 100 idol: ca sĩ, rapper, streamer, diễn viên Việt & K-pop, cùng các nhân vật meme, hoạt hình nổi tiếng.' },
  { id:'idol_ghep', name:'🤝 Ghép Ảnh Cùng Idol', tags:['idol','ai'], items:VIP_IDOLS,
    note:'AI ghép bạn vào cùng khung hình với idol yêu thích, như chụp chung thật.' },

  { id:'trending', name:'✨ Tính Năng Đặc Biệt', tags:['fun'], items:[
    ['Lời Chúc Sinh Nhật 🎂','a:birthday_wish_icon.png',0],['Thứ Hôm Nay','a:text_behind_weekday_icon_sm.png',0],
    ['Kính Mưa Hơi Nước','a:rain_glass_icon_sm.png',0],['Giải Bài Tập','a:giai_bai_tap_icon_sm.png',0],
    ['💞 Ghép Đôi Ngẫu Nhiên','a:pb_random_match_icon.png',0],['Ngày Ấy & Bây Giờ ⏳','a:then_now_icon_sm.png',0],
    ['Photobook 3D','a:photobook_icon.png',0],['🎬 Video Recap 2026','a:recap_2026_icon.png',0],
    ['🎵 Spotify Canvas','a:spotify_icon.png',0],['📤 Up Video','https://img.nodns.vn/uploads/vstudio/upvideo_icon.png',0] ]},

  { id:'giang_sinh', name:'🎄 Giáng Sinh 2026', tags:['season'], items:[
    ['Đêm Noel Bên Cây Thông','a:noel_cay_thong_icon_sm.png',0],['Chợ Giáng Sinh Châu Âu','a:noel_cho_giang_sinh_icon_sm.png',0],
    ['Noel Nhà Thờ Lớn Hà Nội','a:noel_nha_tho_lon_icon_sm.png',0],['Noel Nhà Thờ Đức Bà','a:noel_duc_ba_icon_sm.png',0],
    ['Làng Tuyết Cực Quang','a:noel_lang_tuyet_icon_sm.png',0],['Xe Trượt Tuyết Đêm Trăng','a:noel_xe_tuan_loc_icon_sm.png',0],
    ['Quấn Đèn Lung Linh','a:noel_day_den_icon_sm.png',0],['Đông Ấm Áp','a:noel_len_dong_icon_sm.png',0],
    ['Tuần Lộc Đáng Yêu','a:noel_tuan_loc_icon_sm.png',0],['Dạ Hội Nhung Đỏ','a:noel_da_hoi_icon_sm.png',0],
    ['Quý Ông Noel','a:noel_quy_ong_icon_sm.png',0],['Hoàng Gia Băng Tuyết','a:noel_bang_tuyet_icon_sm.png',0],
    ['Quả Cầu Tuyết','a:noel_qua_cau_icon_sm.png',0],['Búp Bê Len Noel','a:noel_bup_be_len_icon_sm.png',0],
    ['Hộp Quà Đồ Chơi','a:noel_hop_qua_icon_sm.png',0],['Bánh Gừng Ngọt Ngào','a:noel_banh_gung_icon_sm.png',0],
    ['Hoạt Hình Noel 3D','a:noel_hoat_hinh_icon_sm.png',0],['Vòng Thông Giáng Sinh','a:noel_fr_thong_icon_sm.png',0],
    ['Khung Kẹo Gậy','a:noel_fr_keo_icon_sm.png',0],['Rèm Đèn Vàng','a:noel_fr_den_icon_sm.png',0],
    ['Tuyết Rơi','a:noel_fr_tuyet_icon_sm.png',0] ]},

  { id:'boi_toan', name:'🔮 Bói Toán Mỗi Ngày', tags:['fun'], items:[
    ['🪙 Gieo Quẻ Hôm Nay','a:fortune_gieo_que_icon_cv.png',0],['🎋 Xin Xăm Cầu May','a:fortune_xin_xam_icon_cv.png',0],
    ['📜 Nên & Kỵ Hôm Nay','a:fortune_nen_ky_icon_cv.png',0],['💫 Vận May Hôm Nay','a:fortune_van_may_icon_cv.png',0] ]},

  { id:'cau_trend', name:'💬 Trend Câu Nói', tags:['fun'], items:[
    ['🎲 Câu Trend Ngẫu Nhiên','a:tb_trend_random_icon_sm.png',0],['Đang trong quá trình tích lũy…','a:tb_trend_001_icon_sm.png',0],
    ['Ví mỏng nhưng lòng dày','a:tb_trend_002_icon_sm.png',0],['Hết tiền nhưng vẫn sang','a:tb_trend_003_icon_sm.png',0],
    ['Đi làm để đóng tiền nhà','a:tb_trend_004_icon_sm.png',0],['Lương về rồi lương đi','a:tb_trend_005_icon_sm.png',0],
    ['Chờ lương như chờ người yêu','a:tb_trend_007_icon_sm.png',0],['Tiết kiệm từ ngày mai','a:tb_trend_008_icon_sm.png',0],
    ['Đầu tư vào bản thân (ăn)','a:tb_trend_010_icon_sm.png',0],['Tiền đi thì tiền sẽ về','a:tb_trend_012_icon_sm.png',0],
    ['Cuối tháng ăn mì','a:tb_trend_013_icon_sm.png',0],['Tài khoản còn 0đ','a:tb_trend_015_icon_sm.png',0],
    ['Tuyệt đối điện ảnh','a:tb_trend_023_icon_sm.png',0],['Hẹ hẹ hẹ','a:tb_trend_027_icon_sm.png',0],
    ['U là trời','a:tb_trend_032_icon_sm.png',0],['Đang đợi người thương','a:tb_trend_052_icon_sm.png',0],
    ['Thương mà không nói','a:tb_trend_063_icon_sm.png',0],['Học không vào','a:tb_trend_076_icon_sm.png',0],
    ['Đẹp trai không lỗi','a:tb_trend_093_icon_sm.png',0],['Bình tĩnh, sống tiếp','a:tb_trend_096_icon_sm.png',0] ]},

  { id:'tua_lai', name:'📼 Tua Lại Kỷ Niệm', tags:['fun'], items:[
    ['📼 Tua Lại Của Bạn','a:rewind_year_icon_sm.png',0],['⏮️ Tuần Qua Của Bạn','a:rewind_week_icon_sm.png',0] ]},

  { id:'camera_dual', name:'📷 Chụp Kép (Ảnh Lồng Ảnh)', tags:['booth'], items:[
    ['Chụp Kép','a:dual_camera_tr_icon_sm.png',0],['Chụp Kép (Góc Trái)','a:dual_camera_tl_icon_sm.png',0] ]},

  { id:'photobooth_4', name:'📸 Photobooth 4 Ảnh', tags:['booth'], items:[
    ['Locket','a:locket_mw54se7c_icon_sm.png',0],['Locket Gold','a:locket_gold_mw54un3d_icon_sm.png',0],
    ['Locket Blue','a:locket_blue_mvw9kfxu_icon_sm.png',0],['Photobooth K-Pop','a:photobooth_kpop_mvwetg7u_icon_sm.png',0],
    ['Photobooth Đính Đá','a:photobooth_inh_a_mw5597g2_icon_sm.png',0],['Photobooth 2 Ô','a:photobooth_2_mvwex7u3_icon_sm.png',0],
    ['Hello Kitty','a:hello_kitty_mw54qewe_icon_sm.png',0],['Chiikawa','a:chiikawa_mw54wcj5_icon_sm.png',0],
    ['Khung Mèo','a:khung_meo_mw1uyhqc_icon_sm.png',0],['Ếch Xanh','a:ech_xanh_mw55co16_icon_sm.png',0],
    ['Mùa Đông Tới Rồi','a:mua_ong_toi_roi_mw8ssfhq_icon_sm.png',0],['20/11','a:20_11_mvy0jgwd_icon_sm.png',0],
    ['Sinh Nhật','a:sinh_nhat_mw55jgx6_icon_sm.png',0],['Giáng Sinh An Lành','a:giang_sinh_an_lanh_mwknobcl_icon_sm.png',0],
    ['Bánh Bèo','a:pb_coquette_642aab_icon_sm.png',0],['Dễ Thương','a:pb_pastel_a6e7a8_icon_sm.png',0],
    ['Giáng Sinh','a:pb_noel_5986d8_icon_sm.png',0],['Hội Bạn Thân','a:pb_besties_9cad9c_icon_sm.png',0],
    ['Sinh Nhật Vui Vẻ','a:pb_birthday_f39829_icon_sm.png',0],['Mùa Hè','a:pb_summer_725b5e_icon_sm.png',0],
    ['Vườn Hoa','a:pb_garden_c78340_icon_sm.png',0],['Kẹo Ngọt','a:pb_candy_db4df4_icon_sm.png',0],
    ['Game On','a:pb_gaming_ab6cfb_icon_sm.png',0],['Retro Film','a:pb_retro_0f5ad8_icon_sm.png',0],
    ['Photo Strip','a:pb_photostrip_db09ee_icon_sm.png',0],['Thám Tử Nhỏ','a:pb_conan_detective_402042_icon_sm.png',0],
    ['2027','a:gop_84f51cd795_icon_sm.png',0],['Lửa Không Cần Mua','a:gop_7cf7ba9ff3_icon_sm.png',0],
    ['We Bare Bears','a:gop_f2c9ff0bf0_icon_sm.png',0],['Giáng Sinh An Lành 🎄','a:gop_59fb079688_icon_sm.png',0] ]},

  { id:'photobooth_2', name:'📸 Photobooth 2 Ảnh', tags:['booth','season'], items:[
    ['Mùa Đông Tới Rồi','a:mua_ong_toi_roi_mw8sus0u_icon_sm.png',0],['Noel','a:noel_mw57nf27_icon_sm.png',0],
    ['Sinh Nhật','a:sinh_nhat_2_anh_mw55makg_icon_sm.png',0] ]},

  { id:'photobooth_1', name:'📸 Photobooth 1 Ảnh', tags:['booth'], items:[
    ['Photobooth Spotify','a:photobooth_spotify_mvyy2chu_icon_sm.png',0],['Hello Kitty','a:hello_kitty_mwkn0hpt_icon_sm.png',0],
    ['Y2K Party','a:pb_y2k_2a82e4_icon_sm.png',0],['Thiên Thần','a:pb_angelcore_baf799_icon_sm.png',0],
    ['Bản Ngã','a:pb_grunge_711d7d_icon_sm.png',0],['Neon City','a:pb_cyber_0d723b_icon_sm.png',0],
    ['Yêu Thương','a:pb_love_234464_icon_sm.png',0],['Vũ Trụ','a:pb_galaxy_53fc81_icon_sm.png',0],
    ['Street 2026','a:pb_street_fa6d61_icon_sm.png',0],['Main Character','a:pb_mainchar_55a54b_icon_sm.png',0],
    ['Lofi Mood','a:pb_lofi_32920d_icon_sm.png',0],['Shin-Chan Gia Đình','a:pb_shin1_family_8ab69f_icon_sm.png',0],
    ['Shin-Chan Trường Học','a:pb_shin2_school_6b6663_icon_sm.png',0],['Shin-Chan Vui Nhộn','a:pb_shin3_toon_9295f9_icon_sm.png',0],
    ['Shin-Chan Nhiều Màu','a:pb_shin4_colors_6831c9_icon_sm.png',0],['Shin-Chan Bạn Bè','a:pb_shin5_friends_832f31_icon_sm.png',0],
    ['Hello Kitty Ribbon','a:pb_hellokitty_bow_6c3140_icon_sm.png',0],['Shin-Chan & Bạn','a:pb_shin_mix_a_3b9e52_icon_sm.png',0],
    ['Shin-Chan Phiêu Lưu','a:pb_shin_mix_b_757c77_icon_sm.png',0],['Hello Kitty Sweet','a:pb_hellokitty_a_a6443b_icon_sm.png',0],
    ['Sanrio Mix Pastel','a:pb_sanrio_kuromi_a_c52845_icon_sm.png',0],['Sanrio Dàn Nhân Vật','a:pb_sanrio_mix_a_c65af3_icon_sm.png',0],
    ['Hello Kitty Dâu Tây','a:pb_sanrio_strawberry_6b9af8_icon_sm.png',0],['Kuromi & Bạn Bè','a:pb_sanrio_kuromi_b_9c8cb5_icon_sm.png',0],
    ['Hello Kitty × Kuromi','a:pb_hk_kuromi_mix_3b4acf_icon_sm.png',0],['Sanrio Cinnamoroll','a:pb_sanrio_cinnamon_b38b0f_icon_sm.png',0],
    ['Hello Kitty Hồng','a:pb_hk_ribbon_b_c6fb34_icon_sm.png',0],['Khung Đặc Biệt','a:gop_98adfff56f_icon_sm.png',0] ]},

  { id:'friend_booth', name:'👫 Photobooth Chụp Cùng Bạn', tags:['booth'],
    note:'Chụp photobooth chung với bạn bè, dùng được các khung ở trên.', items:[
    ['Chụp Kép','a:dual_camera_tr_icon_sm.png',0],['Locket','a:locket_mw54se7c_icon_sm.png',0],
    ['Locket Gold','a:locket_gold_mw54un3d_icon_sm.png',0],['Photobooth K-Pop','a:photobooth_kpop_mvwetg7u_icon_sm.png',0],
    ['Hello Kitty','a:hello_kitty_mw54qewe_icon_sm.png',0],['Chiikawa','a:chiikawa_mw54wcj5_icon_sm.png',0],
    ['Photo Cute','a:photo_cute_mvyx7n6v_icon_sm.png',0],['Hội Bạn Thân','a:pb_besties_9cad9c_icon_sm.png',0] ], count:36 },

  { id:'stickers', name:'🏷️ Sticker Miễn Phí', tags:['fun'], items:[
    ['Cute','a:cute_mvw87pks_icon_sm.png',0],['Cá Cute','a:ca_cute_mvtvc9i5_icon_sm.png',0],
    ['Locket Của Tớ','a:locket_cua_to_mvtvvya8_icon_sm.png',0] ]},

  { id:'meme', name:'😂 Meme Giải Trí', tags:['fun'], items:[
    ['Công Chúa Phòng Trọ','a:cong_chua_phong_tro_mw5umhsw_icon_sm.png',0],['Hoàng Tử KTX','a:hoang_tu_ktx_mw5una69_icon_sm.png',0],
    ['Lốp Trưởng','a:lop_truong_mw5tp28r_icon_sm.png',0],['Đi Phụ Hồ','a:meme_phu_ho_icon_v2_sm.png',0],
    ['Về Quê Nuôi Cá','a:meme_ve_que_nuoi_ca_icon_v2_sm.png',0],['Chốt Đơn Livestream','a:meme_chot_don_icon_v2_sm.png',0] ]},

  { id:'trend_viral', name:'🔥 Trend Hot Mạng Xã Hội', tags:['fun','ai'], items:[
    ['Mô Hình Figure 1/7','a:trend_figure_desk_icon_sm.png',0],['Hộp Action Figure','a:trend_action_box_icon_sm.png',0],
    ['Nhân Vật LEGO','a:trend_lego_box_icon_sm.png',0],['Hoạt Hình 3D','a:trend_pixar_3d_icon_sm.png',0],
    ['Polaroid Treo Dây','a:trend_polaroid_string_icon_sm.png',0],['Kỷ Yếu Thập Niên 90','a:trend_yearbook_90s_icon_sm.png',0],
    ['Áo Dài Tinh Khôi','a:trend_ao_dai_icon_v2_sm.png',0],['Ngắm Tranh Bảo Tàng','a:trend_museum_portrait_icon_sm.png',0],
    ['Truyện Tranh Manga','a:trend_manga_bw_icon_sm.png',0],['Lá Bài Tarot','a:trend_tarot_card_icon_sm.png',0],
    ['Chai Thủy Tinh Kỷ Niệm','a:trend_bottle_diorama_icon_sm.png',0],['Ảnh Thẻ Công Sở','a:trend_id_photo_icon_sm.png',0],
    ['Tượng Khổng Lồ','a:trend_giant_statue_icon_sm.png',0],['Make-up Douyin','a:trend_douyin_makeup_icon_sm.png',0],
    ['Lễ Tốt Nghiệp','a:trend_tot_nghiep_icon_v2_sm.png',0],['Idol K-pop Sân Khấu','a:trend_kpop_idol_icon_v2_sm.png',0],
    ['Thời Trang Tạp Chí','a:trend_magazine_icon_v2_sm.png',0],['Hoa Hậu Đăng Quang','a:trend_hoa_hau_icon_v2_sm.png',0] ]},

  { id:'nghe_nghiep', name:'🛵 Nghề Nghiệp & Shipper', tags:['fun'], items:[
    ['Shipper Giao Hàng','a:job_shipper_icon_v2_sm.png',0],['Shipper ShopeeFood','a:job_shopeefood_icon_v2_sm.png',0],
    ['Tài Xế Grab','a:job_grab_icon_v2_sm.png',0],['Tài Xế Xanh SM','a:job_xanh_sm_icon_v2_sm.png',0],
    ['Bác Sĩ Tận Tâm','a:job_bac_si_icon_v2_sm.png',0],['Phi Công Lịch Lãm','a:job_phi_cong_icon_v2_sm.png',0],
    ['Tiếp Viên Hàng Không','a:job_tiep_vien_icon_v2_sm.png',0],['Siêu Đầu Bếp','a:job_dau_bep_icon_v2_sm.png',0],
    ['Barista Cà Phê','a:job_barista_icon_v2_sm.png',0] ]},

  { id:'giau_sang', name:'👑 Tổng Tài & Phú Bà', tags:['fun'], items:[
    ['Tổng Tài Bá Đạo','a:rich_tong_tai_icon_v2_sm.png',0],['Phú Bà Sang Chảnh','a:rich_phu_ba_icon_v2_sm.png',0],
    ['Thiếu Gia Sành Điệu','a:rich_thieu_gia_icon_v2_sm.png',0],['Du Thuyền Triệu Đô','a:rich_du_thuyen_icon_v2_sm.png',0],
    ['Phong Cách Old Money','a:rich_chuyen_co_icon_v2_sm.png',0],['Chủ Tịch Nghìn Tỷ','a:rich_chu_tich_icon_v2_sm.png',0] ]},

  { id:'phong_bat', name:'💸 Flex Phông Bạt', tags:['fun'], items:[
    ['iPhone 18 Mới Cứng','a:flex_iphone18_icon_sm.png?v=5',0],['iPhone Duo Màn Gập','a:flex_iphone_duo_icon_sm.png?v=5',0],
    ['Shopping Louis Vuitton','a:flex_lv_icon_sm.png?v=5',0],['Shopping Chanel','a:flex_chanel_icon_sm.png?v=5',0],
    ['Haul Hàng Hiệu','a:flex_haul_icon_sm.png?v=5',0],['Tạo Dáng Siêu Xe','a:flex_supercar_icon_sm.png?v=5',0],
    ['Ôm Cọc Tiền','a:flex_cash_icon_sm.png?v=5',0],['Phi Cơ Riêng','a:flex_jet_icon_sm.png?v=5',0],
    ['Full Đồ Hiệu','a:flex_designer_icon_sm.png?v=5',0] ]},

  { id:'hair', name:'💇 Kiểu Tóc', tags:['ai'], items:[
    ['Bob Cut','l:bob',1],['Okay Wig','l:orange_wig',1],['Buns','l:buns',1],['Mohawk','l:mohawk',1],
    ['Blond & Bleached','l:bleached_hair',1],['Bowling Ball','l:bowling_ball',1],['Beardy','l:beardy',1],
    ['Bob','l:bob',1],['Silver Fox','l:silver_fox',1],['Blonde & Bleached','l:bleached_hair',1] ]},

  { id:'face', name:'🪞 Gương Mặt & Biến Hình', tags:['ai'], items:[
    ['Cutesy','l:cutesy',1],['Sticker Face','l:sticker_face',1],['Influencer','l:influencer',1],
    ['Looks-Maxxing','l:looksmaxing',1],['Bye Brows','l:bye_brows',1],['Beard','l:bearded',1],
    ['Bearded','l:bearded',1],['Braces','l:braces',1],['Toothless','l:toothless',1],['Tatted','l:tatted',1],
    ['5 Years Old','a:five_year_old_icon_sm.png',0],['Fire Breather','l:firebreather',1],['Kisses','l:kisses',1] ]},

  { id:'props', name:'🎀 Phụ Kiện & Đạo Cụ', tags:['ai'], items:[
    ['Flower Crown','l:flower_crown',1],['Love Bug','l:love_bug',1],['Sweet Hearts','l:sweat_hearts',1],
    ['Pet Spider','a:spider_icon_sm.png',0] ]},

  { id:'costumes', name:'🎭 Hóa Trang & Trang Phục', tags:['ai'], items:[
    ['Princess','l:princess',1],['Wedding','l:wedding',1],['Gothic Fashion','a:gothic_icon_sm.png',0],
    ['Cowboy & Cowgirl','l:cowboy',1],['Caribbean Pirate','a:pirate_icon_sm.png',0],['Clown','l:clown',1],
    ['Zombie Apocalypse','a:zombie_icon_sm.png',0],['Giraffe','l:giraffe',1] ]},

  { id:'holidays', name:'🎄 Lễ Hội Theo Mùa', tags:['ai','season'], items:[
    ['Santa','l:santa',1],['Santa Claus','a:filter_cutout_santa_icon_sm.png',0],['Elf','l:elf',1],
    ['Holiday Elf','a:filter_cutout_elf_icon_sm.png',0],['Frosty','l:frosty',1],
    ['Hẹn Nhau Giữa Đông ❄️','a:icon_hen_nhau_giua_dong_sm.png',1],['Mưa Tuyết Sài Gòn 🌨️','a:icon_mua_tuyet_sai_gon_sm.png',1],
    ['Easter Bunny','l:easter_bunny',1],['Easter Chick','l:easter_chick',1],['Leprechaun','l:leprechaun',1],
    ['Lucky Face','l:lucky_face',1],['Yêu Tinh Noel','f:Elf/3D/elf_3d.png',0] ]},

  { id:'celebrate', name:'🎉 Tiệc Tùng & Hiệu Ứng', tags:['ai','fun'], items:[
    ['Happy Birthday','l:happy_birthday',1],['Disco','l:disco',1],['Ca$h Money','l:cash',1],['Slimed','l:slimed',1] ]},

  { id:'ai_more', name:'🤪 Hiệu Ứng AI Vui Khác', tags:['ai','fun'], items:[
    ['Framemog','l:framemog',1],['Baby Tee','l:baby_tee',1],['Founding Father','l:founding_father',1],
    ['Sweat Hearts','l:sweat_hearts',1],['Kẹo Trái Tim','f:Sparkling%20heart/3D/sparkling_heart_3d.png',0],
    ['Hoa Hồng','f:Rose/3D/rose_3d.png',0],['Áo Phông Trái Tim','f:Red%20heart/3D/red_heart_3d.png',0],
    ['Mưa Tiền','f:Money%20with%20wings/3D/money_with_wings_3d.png',0],['Looksmaxing','f:Moai/3D/moai_3d.png',0] ]},

  { id:'scenes', name:'🌋 Bối Cảnh & Thế Giới', tags:['fun'], items:[
    ['Fire World','a:fire_icon_sm.png',0],['Floor is Lava','a:lava_icon_sm.png',0],['Underwater','a:underwater_icon_sm.png',0],
    ['Pouring Rain','a:rain_icon_sm.png',0],['Alien Invasion','a:ufo_icon_sm.png',0],['Background Ghost','a:ghost_icon_sm.png',0] ]},

  { id:'art', name:'🖌️ Phong Cách Nghệ Thuật', tags:['color'], items:[
    ['Watercolor Art','a:watercolor_icon_sm.png',0] ]},

  { id:'tone_trend', name:'🌈 Tone Màu Trend', tags:['color'], items:[
    ['Tone Tây Trong Trẻo','u:tone_tay_trong_treo.png?v=1',0],['Film Phai Màu','u:tone_film_phai.png?v=1',0],
    ['Nâu Socola','u:tone_socola.png?v=1',0] ]},

  { id:'meitu', name:'💄 Bộ Lọc Màu Meitu', tags:['color'], items:[
    ['iPhone 14 Pro Camera (Tự Nhiên)','u:meitu_apple_14p.png?v=2',0],['Trắng Hồng Ngọc Trai (Anatta)','u:meitu_anatta_white.png?v=2',0],
    ['Da Trắng Kem Mịn Màng (Cream Skin)','u:meitu_cream_skin.png?v=2',0],['Da Mọng Nước Thế Hệ Mới','u:meitu_anatta_new.png?v=2',0],
    ['Trắng Tuyết Tinh Khôi','u:meitu_white_pure.png?v=2',0],['Sáng Trong Nét Căng (HD)','u:meitu_bright_sharp.png?v=2',0],
    ['Da Trắng Kem Mịn (Cream Skin)','u:meitu_online_212200001.png?v=2',0],['Trong Vắt Chống Mù (Dehaze Pure)','u:meitu_online_12000004.png?v=2',0],
    ['Chân Dung Toàn Diện (Portrait Pro)','u:meitu_online_12010006.png?v=2',0],['Da Trắng Sứ Cao Cấp','u:meitu_porcelain_white.png?v=2',0],
    ['Tôn Da Tự Nhiên Chống Vàng','u:meitu_natural_skintone.png?v=2',0] ]},

  { id:'xingtu', name:'🎨 Bộ Lọc Màu Xingtu', tags:['color'], items:[
    ['Muối Biển Douyin (Salt)','u:xingtu_salt.png?v=2',0],['Da Trắng Sứ (Whiten Beauty)','u:xingtu_whiten.png?v=2',0],
    ['Đêm Lung Linh (Night Glow)','u:xingtu_night.png?v=2',0],['Film Fuji Superia 800','u:xingtu_fuji_superia.png?v=2',0],
    ['Cam Xanh Neon Hiện Đại','u:xingtu_orange_cyber.png?v=2',0] ]}
];
