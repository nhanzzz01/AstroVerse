export const sections = [
  [
    "solar",
    "Hệ Mặt Trời",
    "Mặt Trời, tám hành tinh và những vệ tinh tự nhiên.",
  ],
  [
    "exoplanets",
    "Ngoại hành tinh",
    "Khám phá những thế giới quay quanh các ngôi sao khác.",
  ],
  [
    "life",
    "Ứng viên có thể sống được",
    "So sánh các ứng viên có khả năng sở hữu điều kiện phù hợp cho sự sống.",
  ],
  [
    "universe",
    "Lịch sử vũ trụ",
    "Dòng thời gian 13,8 tỷ năm, từ vũ trụ sơ khai đến hiện tại.",
  ],
  [
    "deep",
    "Vũ trụ sâu",
    "Hố đen, ngôi sao, thiên hà và những hiện tượng đặc biệt.",
  ],
  [
    "events",
    "Sự kiện",
    "Các cột mốc trong lịch sử thiên văn và thám hiểm không gian.",
  ],
  ["uap", "Hồ sơ UFO/UAP", "Đọc hồ sơ theo mức độ xác thực của bằng chứng."],
  [
    "missions",
    "Nhiệm vụ",
    "Các tàu vũ trụ, kính viễn vọng và hành trình thám hiểm.",
  ],
  ["astronauts", "Phi hành gia", "Những con người đã mở đường vào không gian."],
  ["gallery", "Thư viện", "Ảnh và phim từ các nhiệm vụ quan sát vũ trụ."],
  [
    "sim",
    "Mô phỏng 3D",
    "Điều khiển góc nhìn, tốc độ và theo dõi các thiên thể.",
  ],
  [
    "learn",
    "Góc học tập",
    "So sánh, tính toán và tự kiểm tra kiến thức thiên văn.",
  ],
  ["saved", "Yêu thích", "Bộ sưu tập cá nhân của bạn."],
];
const nasa = "https://science.nasa.gov/";
const photo = (id) => "https://images.nasa.gov/details/" + id;
const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const make = (category, name, summary, link, extra = {}) => ({
  id: extra.id || slug(name),
  category,
  name,
  summary,
  link,
  ...extra,
});
export const solarRows = [
  [
    "sun",
    "Mặt Trời",
    "sun",
    "PIA03149",
    1392700,
    "1,989 × 10³⁰ kg",
    "≈ 5.500 °C (quang quyển)",
    274,
    0,
    "≈ 25 ngày ở xích đạo",
    "—",
    "Ngôi sao hình thành từ sự co sụp của đám mây khí và bụi khoảng 4,6 tỷ năm trước.",
    "Hydro và heli. Phản ứng nhiệt hạch xảy ra trong lõi, bên ngoài là quang quyển, sắc quyển và vành nhật hoa.",
    "Nhiệt độ và bức xạ quá cao.",
    "Parker Solar Probe nghiên cứu vành nhật hoa và gió Mặt Trời.",
    0xffaa41,
    4.4,
  ],
  [
    "mercury",
    "Sao Thủy",
    "mercury",
    "PIA15162",
    4879,
    "3,301 × 10²³ kg",
    "−180 đến 430 °C",
    3.7,
    57.9,
    "58,6 ngày",
    "88 ngày",
    "Hình thành từ vật chất gần Mặt Trời; nguyên nhân lõi lớn vẫn đang được nghiên cứu.",
    "Lõi sắt lớn, lớp phủ đá mỏng và ngoại quyển rất thưa.",
    "Bề mặt có biên độ nhiệt rất cao và thiếu khí quyển dày.",
    "MESSENGER cung cấp bằng chứng về băng nước trong các hố cực luôn nằm trong bóng tối.",
    0xb8a38e,
    0.55,
  ],
  [
    "venus",
    "Sao Kim",
    "venus",
    "PIA00271",
    12104,
    "4,867 × 10²⁴ kg",
    "≈ 464 °C",
    8.87,
    108.2,
    "243 ngày, quay nghịch",
    "225 ngày",
    "Hình thành từ đĩa bụi đá của Hệ Mặt Trời sơ khai.",
    "Hành tinh đá với khí quyển CO₂ dày và mây axit sulfuric.",
    "Bề mặt cực nóng. Khả năng vi sinh vật trong mây vẫn là giả thuyết.",
    "Magellan lập bản đồ bề mặt bằng radar; phân tích dữ liệu ghi nhận dấu hiệu núi lửa hoạt động.",
    0xffca80,
    0.88,
  ],
  [
    "earth",
    "Trái Đất",
    "earth",
    "as17-148-22727",
    12742,
    "5,972 × 10²⁴ kg",
    "≈ 15 °C (trung bình)",
    9.81,
    149.6,
    "23 giờ 56 phút",
    "365,26 ngày",
    "Vật chất đá kết tụ khoảng 4,54 tỷ năm trước. Va chạm lớn trong giai đoạn sơ khai là lời giải thích dẫn đầu cho nguồn gốc Mặt Trăng.",
    "Lõi kim loại, lớp phủ và vỏ đá. Khí quyển chủ yếu gồm nitơ và oxy.",
    "Thiên thể duy nhất đã được xác nhận có sự sống.",
    "Vệ tinh Landsat theo dõi biến đổi bề mặt Trái Đất từ năm 1972.",
    0x5599ff,
    1,
  ],
  [
    "mars",
    "Sao Hỏa",
    "mars",
    "PIA00407",
    6779,
    "6,417 × 10²³ kg",
    "≈ −63 °C (trung bình)",
    3.71,
    227.9,
    "24 giờ 37 phút",
    "687 ngày",
    "Hành tinh đá hình thành khoảng 4,5 tỷ năm trước. Nước từng chảy trên nhiều khu vực.",
    "Lõi kim loại và bề mặt giàu oxit sắt. Khí quyển mỏng, chủ yếu CO₂.",
    "Từng có môi trường phù hợp với sự sống vi sinh. Chưa phát hiện sự sống.",
    "Perseverance khảo sát trầm tích hồ cổ trong hố Jezero và lưu mẫu.",
    0xf17745,
    0.69,
  ],
  [
    "jupiter",
    "Sao Mộc",
    "jupiter",
    "PIA02873",
    139820,
    "1,898 × 10²⁷ kg",
    "≈ −110 °C (đỉnh mây)",
    24.79,
    778.6,
    "9 giờ 56 phút",
    "11,86 năm",
    "Tích tụ hydro và heli trong đĩa tiền hành tinh trước khi khí phân tán.",
    "Khổng lồ khí với hydro kim loại sâu bên trong, các đai mây và bão.",
    "Europa có thể có đại dương dưới băng. Điều kiện tại Sao Mộc rất khắc nghiệt.",
    "Juno quan sát các xoáy cực và đo trường hấp dẫn.",
    0xe5b583,
    2.35,
  ],
  [
    "saturn",
    "Sao Thổ",
    "saturn",
    "PIA21345",
    116460,
    "5,683 × 10²⁶ kg",
    "≈ −140 °C (đỉnh mây)",
    10.44,
    1433.5,
    "≈ 10 giờ 33 phút",
    "29,45 năm",
    "Tích tụ hydro và heli trong Hệ Mặt Trời sơ khai. Tuổi của các vành đai vẫn đang được nghiên cứu.",
    "Khổng lồ khí với vành đai phần lớn gồm các mảnh băng.",
    "Vệ tinh Enceladus có đại dương dưới bề mặt và là mục tiêu nghiên cứu khả năng sống được.",
    "Cassini phát hiện các vòi phun từ cực nam của Enceladus.",
    0xdec18a,
    1.94,
  ],
  [
    "uranus",
    "Sao Thiên Vương",
    "uranus",
    "PIA18182",
    50724,
    "8,681 × 10²⁵ kg",
    "≈ −195 °C (đỉnh mây)",
    8.69,
    2872.5,
    "17 giờ 14 phút, quay nghịch",
    "84 năm",
    "Hình thành ở vùng ngoài giàu chất dễ bay hơi. Các va chạm cổ có thể giải thích độ nghiêng trục lớn.",
    "Khổng lồ băng giàu nước, amoniac và methane. Khí methane hấp thụ ánh sáng đỏ.",
    "Chưa có bằng chứng cho môi trường sống được trong khí quyển.",
    "Voyager 2 bay qua năm 1986 và phát hiện các vệ tinh, vành đai mới.",
    0x97dce1,
    1.4,
  ],
  [
    "neptune",
    "Sao Hải Vương",
    "neptune",
    "PIA01492",
    49244,
    "1,024 × 10²⁶ kg",
    "≈ −200 °C (đỉnh mây)",
    11.15,
    4495.1,
    "16 giờ 6 phút",
    "164,8 năm",
    "Tích tụ vật chất băng ở hệ ngoài và có thể đã dịch chuyển quỹ đạo.",
    "Khổng lồ băng có khí quyển gồm hydro, heli và methane, với gió rất mạnh.",
    "Chưa có bằng chứng về sự sống. Triton là đối tượng nghiên cứu đại dương ngầm tiềm năng.",
    "Voyager 2 quan sát Vết Tối Lớn trong lần bay qua năm 1989.",
    0x547cf0,
    1.33,
  ],
  [
    "moon",
    "Mặt Trăng",
    "moon",
    "PIA00302",
    3475,
    "7,342 × 10²² kg",
    "−173 đến 127 °C",
    1.62,
    149.6,
    "27,3 ngày",
    "27,3 ngày quanh Trái Đất",
    "Có thể hình thành từ mảnh vỡ sau một va chạm lớn vào Trái Đất sơ khai.",
    "Vỏ đá, lớp phủ và lõi nhỏ, bao quanh bởi ngoại quyển rất thưa.",
    "Chưa phát hiện sự sống. Băng nước tồn tại tại một số vùng tối vĩnh viễn gần cực.",
    "Các mẫu Apollo giúp định tuổi đá Mặt Trăng; LCROSS phát hiện nước trong vật chất bắn lên từ vùng cực.",
    0xa9a6aa,
    0.31,
  ],
];
export const planets = solarRows.map(
  ([
    id,
    name,
    img,
    photoId,
    diameter,
    mass,
    temp,
    g,
    distance,
    rotation,
    period,
    summary,
    structure,
    life,
    discovery,
    color,
    radius,
  ]) =>
    make(
      "solar",
      name,
      summary,
      id === "moon"
        ? nasa + "moon/"
        : id === "sun"
          ? nasa + "sun/"
          : nasa + id + "/",
      {
        id,
        img,
        photo: photo(photoId),
        diameter,
        mass,
        temp,
        g,
        distance,
        rotation,
        period,
        structure,
        life,
        discovery,
        color,
        radius,
      },
    ),
);
planets.find((p) => p.id === "jupiter").photo =
  "https://photojournal.jpl.nasa.gov/catalog/PIA02873";
const moons = [
  [
    "Phobos",
    "Sao Hỏa",
    "Vệ tinh gần Sao Hỏa có hố va chạm Stickney. Quỹ đạo đang dần hạ thấp.",
    "phobos",
  ],
  [
    "Deimos",
    "Sao Hỏa",
    "Vệ tinh nhỏ hơn của Sao Hỏa, có bề mặt phủ vật liệu mịn.",
    "deimos",
  ],
  [
    "Io",
    "Sao Mộc",
    "Lực thủy triều làm nội thất nóng lên và duy trì hoạt động núi lửa mạnh.",
    "io",
  ],
  [
    "Europa",
    "Sao Mộc",
    "Dữ liệu từ các nhiệm vụ Galileo và sau đó ủng hộ khả năng có đại dương mặn bên dưới lớp băng.",
    "europa",
  ],
  [
    "Ganymede",
    "Sao Mộc",
    "Vệ tinh lớn nhất Hệ Mặt Trời và có từ trường riêng.",
    "ganymede",
  ],
  [
    "Callisto",
    "Sao Mộc",
    "Bề mặt có nhiều hố va chạm. Dữ liệu từ trường gợi ý khả năng có đại dương bên dưới.",
    "callisto",
  ],
  [
    "Titan",
    "Sao Thổ",
    "Khí quyển giàu nitơ và có hồ methane, ethane lỏng. Huygens đã hạ cánh năm 2005.",
    "titan",
  ],
  [
    "Enceladus",
    "Sao Thổ",
    "Cassini phát hiện nước, muối và các hợp chất trong vật liệu phun từ đại dương bên dưới vỏ băng.",
    "enceladus",
  ],
  [
    "Triton",
    "Sao Hải Vương",
    "Chuyển động theo quỹ đạo nghịch hành và có các vòi phun được Voyager 2 quan sát.",
    "triton",
  ],
].map(([name, parent, summary, id]) =>
  make("solar", name, summary, nasa + "solar-system/moons/" + id + "/", {
    parent,
  }),
);
const archive = "https://exoplanetarchive.ipac.caltech.edu/";
const exoRows = [
  [
    "Proxima Centauri b",
    4.24,
    2016,
    "Vận tốc xuyên tâm",
    "Khối lượng tối thiểu khoảng 1,1 lần Trái Đất. Sao chủ bùng phát mạnh, gây khó khăn cho việc duy trì khí quyển.",
    "Có thể nhận mức chiếu xạ cho phép nước lỏng nếu khí quyển phù hợp. Nhiệt độ bề mặt chưa được đo.",
  ],
  [
    "Kepler-186 f",
    580,
    2014,
    "Quá cảnh",
    "Bán kính khoảng 1,2 lần Trái Đất. Nhận ít ánh sáng từ sao chủ hơn Trái Đất.",
    "Có thể giữ nước lỏng nếu hiệu ứng nhà kính đủ mạnh. Thành phần khí quyển và nhiệt độ bề mặt chưa rõ.",
  ],
  [
    "Kepler-442 b",
    1200,
    2015,
    "Quá cảnh",
    "Bán kính khoảng 1,34 lần Trái Đất, quay quanh sao lùn cam.",
    "Nằm trong vùng có thể sống được theo mô hình. Nhiệt độ bề mặt, nước lỏng và khí quyển chưa được đo.",
  ],
  [
    "Kepler-452 b",
    1800,
    2015,
    "Quá cảnh",
    "Quay quanh sao tương tự Mặt Trời. Bán kính khoảng 1,6 lần Trái Đất và chưa rõ thành phần.",
    "Có khả năng là hành tinh đá hoặc chứa nhiều khí. Nhiệt độ và nước bề mặt phụ thuộc vào thành phần và khí quyển.",
  ],
  [
    "TRAPPIST-1 e",
    40.7,
    2017,
    "Quá cảnh",
    "Thế giới kích thước gần Trái Đất, có thể bị khóa thủy triều.",
    "Có thể giữ nước lỏng trong một số mô hình khí hậu. Phổ khí quyển và nhiệt độ bề mặt vẫn đang được khảo sát.",
  ],
  [
    "TOI-700 d",
    101.4,
    2020,
    "Quá cảnh",
    "Khoảng 1,1 bán kính Trái Đất. TESS phát hiện bằng phương pháp quá cảnh.",
    "Có thể có nước lỏng theo một số mô hình. Chưa xác định nhiệt độ bề mặt và khí quyển.",
  ],
  [
    "TOI-700 e",
    101.4,
    2023,
    "Quá cảnh",
    "Bán kính xấp xỉ Trái Đất và nhận nhiều bức xạ hơn TOI-700 d.",
    "Nằm trong vùng có thể sống được theo ước tính lạc quan. Nhiệt độ bề mặt và đại dương chưa được quan sát.",
  ],
  [
    "LHS 1140 b",
    48.9,
    2017,
    "Quá cảnh",
    "Nặng hơn Trái Đất và có thể giàu nước.",
    "Dữ liệu hiện có cho phép nhiều cách giải thích về khí quyển và bề mặt, kể cả mô hình đại dương cục bộ.",
  ],
  [
    "51 Pegasi b",
    50.6,
    1995,
    "Vận tốc xuyên tâm",
    "Sao Mộc nóng và là ngoại hành tinh đầu tiên được xác nhận quanh một sao giống Mặt Trời.",
  ],
  [
    "WASP-39 b",
    700,
    2011,
    "Quá cảnh",
    "Khổng lồ khí nóng. Webb phát hiện CO₂ và các dấu hiệu quang hóa trong khí quyển.",
  ],
  [
    "HR 8799 b",
    133,
    2008,
    "Chụp ảnh trực tiếp",
    "Một trong những ngoại hành tinh đầu tiên được chụp ảnh trực tiếp cùng các hành tinh khác trong hệ.",
  ],
];
export const exos = exoRows.map(
  ([name, distance, year, method, summary, life]) =>
    make(
      "exoplanets",
      name,
      summary,
      archive +
        "overview/" +
        encodeURIComponent(
          name === "Proxima Centauri b" ? "Proxima Cen b" : name,
        ),
      { distance, year, method, life },
    ),
);
const list = (cat, rows) =>
  rows.map(([name, summary, link, extra]) =>
    make(cat, name, summary, link, extra),
  );
const universe = list("universe", [
  [
    "Trước Big Bang",
    "Giả thuyết vũ trụ nảy, lạm phát vĩnh cửu và hiệu ứng lượng tử ở thời kỳ cực sớm chưa có kiểm chứng trực tiếp.",
    nasa + "universe/overview/",
    { date: "Giả thuyết" },
  ],
  [
    "Big Bang và giãn nở",
    "Vũ trụ quan sát được tiến hóa từ trạng thái nóng, đặc và đang giãn nở. Lạm phát là mô hình cho một giai đoạn giãn nở rất nhanh ban đầu.",
    nasa + "universe/overview/",
    { date: "≈ 13,8 tỷ năm trước" },
  ],
  [
    "Vật chất và hạt nhân",
    "Quark kết hợp thành proton và neutron. Trong vài phút đầu, các phản ứng tạo hạt nhân nhẹ như hydro và heli.",
    nasa + "universe/overview/",
    { date: "Vài phút đầu" },
  ],
  [
    "Nguyên tử và nền vi sóng",
    "Khi nguội đủ, electron kết hợp với hạt nhân. Ánh sáng thoát ra và được quan sát ngày nay qua bức xạ nền vi sóng.",
    nasa + "universe/overview/",
    { date: "≈ 380.000 năm sau Big Bang" },
  ],
  [
    "Sao và thiên hà đầu tiên",
    "Khí tụ lại dưới tác dụng hấp dẫn, hình thành sao đầu tiên và các thiên hà sớm. Webb khảo sát kỷ nguyên này bằng ánh sáng hồng ngoại.",
    nasa + "mission/webb/",
    { date: "Vài trăm triệu năm sau Big Bang", img: "webb" },
  ],
  [
    "Hệ Mặt Trời và Trái Đất",
    "Một đám mây khí và bụi sụp đổ, hình thành Mặt Trời và đĩa vật chất nơi các hành tinh dần kết tụ.",
    nasa + "solar-system/",
    { date: "≈ 4,6 tỷ năm trước", img: "earth" },
  ],
  [
    "Vũ trụ hôm nay và tương lai",
    "Phép đo siêu tân tinh cho thấy sự giãn nở đang tăng tốc. Nếu xu hướng tiếp tục như trong mô hình chuẩn, các thiên hà xa sẽ dần khuất khỏi tầm quan sát và vũ trụ tiếp tục nguội.",
    nasa + "universe/dark-energy/",
    { date: "Hiện tại và tương lai" },
  ],
]);
const deep = list("deep", [
  [
    "Hố đen",
    "Chân trời sự kiện là biên giới mà tín hiệu từ phía trong không thể tới người quan sát rất xa. Nhiều hố đen khối lượng sao hình thành sau khi sao nặng suy sụp.",
    nasa + "universe/black-holes/",
  ],
  [
    "M87*",
    "Ảnh công bố năm 2019 của EHT cho thấy một vành phát xạ bao quanh vùng tối ở trung tâm thiên hà M87.",
    "https://eventhorizontelescope.org/",
  ],
  [
    "Sagittarius A*",
    "Hố đen siêu nặng ở tâm Dải Ngân Hà, khoảng 4 triệu khối lượng Mặt Trời. EHT công bố ảnh năm 2022.",
    "https://eventhorizontelescope.org/",
  ],
  [
    "Dải Ngân Hà",
    "Thiên hà xoắn ốc có thanh ngang và là nơi Hệ Mặt Trời tồn tại.",
    nasa + "universe/galaxies/",
  ],
  [
    "Thiên hà Andromeda",
    "Thiên hà xoắn ốc lớn gần chúng ta, cách khoảng 2,5 triệu năm ánh sáng.",
    nasa + "universe/galaxies/",
  ],
  [
    "Vòng đời ngôi sao",
    "Sao hình thành trong đám mây phân tử. Sao khối lượng thấp có thể kết thúc dưới dạng sao lùn trắng, sao rất nặng có thể tạo sao neutron hoặc hố đen.",
    nasa + "universe/stars/",
  ],
  [
    "Tinh vân",
    "Các vùng khí và bụi. Một số là nơi hình thành sao, một số là lớp khí do sao già thải ra hoặc tàn dư của vụ nổ.",
    nasa + "universe/nebulae/",
    { img: "nebula" },
  ],
  [
    "Siêu tân tinh",
    "Vụ nổ có thể xảy ra khi lõi của một sao nặng suy sụp hoặc khi sao lùn trắng trải qua phản ứng nhiệt hạch mất kiểm soát.",
    nasa + "universe/stars/",
  ],
  [
    "Sóng hấp dẫn",
    "Gợn trong không-thời gian do hệ có khối lượng lớn chuyển động gia tốc. LIGO quan sát tín hiệu từ hai hố đen hợp nhất năm 2015.",
    "https://www.ligo.caltech.edu/page/what-are-gw",
  ],
]);
const uap = list("uap", [
  [
    "Hồ sơ UAP",
    "NASA công bố báo cáo nghiên cứu độc lập năm 2023. Một số quan sát thiếu dữ liệu để nhận dạng.",
    nasa + "uap/",
    { tag: "Có tài liệu • Một số trường hợp chưa giải thích" },
  ],
  [
    "Roswell",
    "Lực lượng Không quân Hoa Kỳ quy các mảnh vỡ thu hồi năm 1947 cho bóng thám không thuộc Project Mogul. Các diễn giải về xác sinh vật ngoài Trái Đất thiếu bằng chứng kiểm chứng được.",
    "https://www.afhistory.af.mil/FAQs/Fact-Sheets/Article/639950/the-roswell-report/",
    { tag: "Có hồ sơ • Diễn giải ngoài hành tinh thiếu bằng chứng" },
  ],
  [
    "Area 51",
    "Cơ sở thử nghiệm tại Nevada được ghi nhận trong lịch sử chương trình máy bay trinh sát U-2 và A-12.",
    "https://www.cia.gov/stories/story/area-51-and-the-accidental-test-flight/",
    { tag: "Cơ sở có thật" },
  ],
  [
    "Wow! Signal",
    "Tín hiệu vô tuyến hẹp 72 giây ghi nhận năm 1977, chưa được quan sát lặp lại một cách xác nhận.",
    "https://www.seti.org/",
    { tag: "Chưa giải thích" },
  ],
  [
    "SETI",
    "Các chương trình SETI tìm kiếm dấu hiệu công nghệ, chẳng hạn tín hiệu vô tuyến có nguồn nhân tạo.",
    "https://www.seti.org/",
    { tag: "Nghiên cứu khoa học" },
  ],
  [
    "Nghịch lý Fermi",
    "Câu hỏi về khoảng cách giữa kỳ vọng có nhiều nền văn minh và việc chưa phát hiện bằng chứng. Các lời giải như Bộ lọc Lớn là giả thuyết.",
    nasa + "search-for-life/",
    { tag: "Giả thuyết" },
  ],
  [
    "Dấu hiệu sự sống trên Sao Hỏa",
    "Perseverance khảo sát đá trầm tích và thu gom mẫu. Các dấu hiệu tiềm năng cần được kiểm tra với những cơ chế phi sinh học khả dĩ.",
    nasa + "mission/mars-2020-perseverance/",
    { tag: "Nghiên cứu khoa học" },
  ],
]);
const missionRows = [
  [
    "Sputnik 1",
    "1957-10-04",
    "Liên Xô",
    "Đưa vệ tinh nhân tạo đầu tiên vào quỹ đạo",
    "Quỹ đạo thấp Trái Đất",
    "Không người lái",
    "Phát tín hiệu vô tuyến và mở đầu kỷ nguyên không gian.",
    "https://www.nasa.gov/history/sputnik-and-the-dawn-of-the-space-age/",
  ],
  [
    "Explorer 1",
    "1958-01-31",
    "Hoa Kỳ",
    "Đo bức xạ và vi thiên thạch",
    "Quỹ đạo Trái Đất",
    "Không người lái",
    "Góp phần phát hiện các vành đai bức xạ Van Allen.",
    nasa + "mission/explorer-1/",
  ],
  [
    "Vostok 1",
    "1961-04-12",
    "Liên Xô",
    "Đưa con người vào quỹ đạo",
    "Một vòng quanh Trái Đất",
    "Yuri Gagarin",
    "Chuyến bay có người lái đầu tiên, kéo dài khoảng 108 phút.",
    "https://www.esa.int/About_Us/ESA_history/50_years_of_humans_in_space",
  ],
  [
    "Vostok 6",
    "1963-06-16",
    "Liên Xô",
    "Nghiên cứu chuyến bay có người lái nhiều ngày",
    "48 vòng quanh Trái Đất",
    "Valentina Tereshkova",
    "Lần đầu tiên một phụ nữ bay vào không gian.",
    "https://www.esa.int/About_Us/ESA_history/50_years_of_humans_in_space",
  ],
  [
    "Apollo 11",
    "1969-07-16",
    "Hoa Kỳ",
    "Đổ bộ có người lái lên Mặt Trăng",
    "Trái Đất → Biển Yên Bình → Trái Đất",
    "Neil Armstrong, Buzz Aldrin, Michael Collins",
    "Armstrong và Aldrin hạ cánh ngày 20/7. Collins điều khiển mô-đun chỉ huy trên quỹ đạo.",
    nasa + "mission/apollo-11/",
    "apollo",
    "https://www.nasa.gov/history/apollo-11-moonwalk/",
  ],
  [
    "Voyager 1",
    "1977-09-05",
    "Hoa Kỳ",
    "Khảo sát các hành tinh ngoài",
    "Sao Mộc → Sao Thổ → không gian liên sao",
    "Không người lái",
    "Chụp ảnh các vệ tinh và đi qua nhật quyển vào năm 2012.",
    nasa + "mission/voyager/",
    "jupiter",
  ],
  [
    "Voyager 2",
    "1977-08-20",
    "Hoa Kỳ",
    "Khảo sát bốn hành tinh khổng lồ",
    "Sao Mộc → Sao Thổ → Sao Thiên Vương → Sao Hải Vương",
    "Không người lái",
    "Tàu duy nhất bay gần Sao Thiên Vương và Sao Hải Vương.",
    nasa + "mission/voyager/",
    "neptune",
  ],
  [
    "Soyuz 37",
    "1980-07-23",
    "Liên Xô và Việt Nam",
    "Nghiên cứu khoa học trong khuôn khổ Interkosmos",
    "Trái Đất → trạm Salyut 6",
    "Viktor Gorbatko, Phạm Tuân",
    "Đưa người Việt Nam đầu tiên vào không gian. Phi hành đoàn trở về bằng Soyuz 36.",
    "https://www.spacefacts.de/mission/english/soyuz-37.htm",
  ],
  [
    "Space Shuttle",
    "1981-04-12",
    "Hoa Kỳ",
    "Vận tải quỹ đạo và nghiên cứu",
    "Quỹ đạo thấp Trái Đất",
    "STS-1 gồm John Young và Robert Crippen",
    "Chương trình thực hiện 135 nhiệm vụ, phóng Hubble và hỗ trợ lắp ráp ISS.",
    "https://www.nasa.gov/space-shuttle/",
  ],
  [
    "ISS",
    "1998-11-20",
    "Hợp tác quốc tế",
    "Phòng thí nghiệm vi trọng lực",
    "Quỹ đạo thấp Trái Đất",
    "Các phi hành đoàn luân phiên",
    "Có người sinh sống liên tục từ tháng 11/2000.",
    "https://www.nasa.gov/international-space-station/",
  ],
  [
    "Hubble",
    "1990-04-24",
    "Hoa Kỳ và ESA",
    "Quan sát vũ trụ từ quỹ đạo",
    "Quỹ đạo thấp Trái Đất",
    "Kính viễn vọng tự động, phóng bằng STS-31",
    "Quan sát trường sâu và giúp cải thiện phép đo tốc độ giãn nở.",
    nasa + "mission/hubble/",
    "galaxy",
  ],
  [
    "Cassini–Huygens",
    "1997-10-15",
    "NASA, ESA và ASI",
    "Khảo sát Sao Thổ và hệ vệ tinh",
    "Sao Kim → Trái Đất → Sao Mộc → Sao Thổ",
    "Không người lái",
    "Huygens hạ cánh xuống Titan. Cassini phát hiện vòi phun của Enceladus.",
    nasa + "mission/cassini/",
    "saturn",
  ],
  [
    "Perseverance",
    "2020-07-30",
    "Hoa Kỳ",
    "Tìm dấu hiệu sinh học cổ và lưu mẫu",
    "Trái Đất → hố Jezero",
    "Không người lái",
    "Thu thập mẫu và triển khai trực thăng Ingenuity.",
    nasa + "mission/mars-2020-perseverance/",
    "mars",
  ],
  [
    "James Webb",
    "2021-12-25",
    "NASA, ESA và CSA",
    "Quan sát vũ trụ bằng hồng ngoại",
    "Trái Đất → vùng điểm Lagrange L2",
    "Không người lái",
    "Quan sát thiên hà sơ khai và quang phổ khí quyển ngoại hành tinh.",
    nasa + "mission/webb/",
    "webb",
  ],
  [
    "Orion và Artemis I",
    "2022-11-16",
    "Hoa Kỳ và ESA",
    "Thử nghiệm SLS và tàu Orion",
    "Trái Đất → quỹ đạo xa quanh Mặt Trăng → Trái Đất",
    "Bay thử không người lái",
    "Orion trở về Thái Bình Dương ngày 11/12/2022.",
    "https://www.nasa.gov/mission/artemis-i/",
  ],
  [
    "New Horizons",
    "2006-01-19",
    "Hoa Kỳ",
    "Khảo sát Sao Diêm Vương và vành đai Kuiper",
    "Sao Mộc → Sao Diêm Vương → Arrokoth",
    "Không người lái",
    "Gửi ảnh cận cảnh đầu tiên của Sao Diêm Vương.",
    nasa + "mission/new-horizons/",
  ],
  [
    "Europa Clipper",
    "2024-10-14",
    "Hoa Kỳ",
    "Đánh giá khả năng sống được của Europa",
    "Trái Đất → Sao Mộc",
    "Không người lái",
    "Đã phóng và đang trên hành trình đến hệ Sao Mộc.",
    nasa + "mission/europa-clipper/",
  ],
];
const missions = missionRows.map(
  ([name, date, country, objective, route, crew, summary, link, img, video]) =>
    make("missions", name, summary, link, {
      date,
      country,
      objective,
      route,
      crew,
      img,
      video,
    }),
);
const peopleRows = [
  [
    "Yuri Gagarin",
    "Liên Xô",
    "1934–1968",
    1,
    "Vostok 1",
    "Phi công và phi hành gia Liên Xô, người đầu tiên bay vào không gian.",
  ],
  [
    "Neil Armstrong",
    "Hoa Kỳ",
    "1930–2012",
    2,
    "Gemini 8, Apollo 11",
    "Phi công thử nghiệm và người đầu tiên bước lên Mặt Trăng.",
  ],
  [
    "Buzz Aldrin",
    "Hoa Kỳ",
    "1930–",
    2,
    "Gemini 12, Apollo 11",
    "Phi công và kỹ sư, người thứ hai bước lên Mặt Trăng.",
  ],
  [
    "Michael Collins",
    "Hoa Kỳ",
    "1930–2021",
    2,
    "Gemini 10, Apollo 11",
    "Điều khiển mô-đun Columbia trong khi hai đồng đội hạ cánh trên Mặt Trăng.",
  ],
  [
    "Valentina Tereshkova",
    "Liên Xô",
    "1937–",
    1,
    "Vostok 6",
    "Vận động viên nhảy dù và người phụ nữ đầu tiên bay vào vũ trụ.",
  ],
  [
    "Phạm Tuân",
    "Việt Nam",
    "1947–",
    1,
    "Soyuz 37 / Soyuz 36",
    "Phi công quân sự và người Việt Nam đầu tiên bay vào vũ trụ.",
  ],
  [
    "Sally Ride",
    "Hoa Kỳ",
    "1951–2012",
    2,
    "STS-7, STS-41-G",
    "Nhà vật lý và người phụ nữ Mỹ đầu tiên trong không gian.",
  ],
  [
    "Alan Shepard",
    "Hoa Kỳ",
    "1923–1998",
    2,
    "Mercury-Redstone 3, Apollo 14",
    "Người Mỹ đầu tiên bay vào không gian và chỉ huy Apollo 14.",
  ],
  [
    "John Glenn",
    "Hoa Kỳ",
    "1921–2016",
    2,
    "Mercury-Atlas 6, STS-95",
    "Người Mỹ đầu tiên bay quanh Trái Đất theo quỹ đạo.",
  ],
];
const people = peopleRows.map(([name, country, date, flights, crew, summary]) =>
  make(
    "astronauts",
    name,
    summary,
    name === "Phạm Tuân"
      ? "https://www.spacefacts.de/mission/english/soyuz-37.htm"
      : country === "Hoa Kỳ"
        ? "https://www.nasa.gov/humans-in-space/astronauts/"
        : "https://www.esa.int/About_Us/ESA_history/50_years_of_humans_in_space",
    { country, date, flights, crew },
  ),
);
const events = [
  ...missions
    .filter((x) =>
      ["sputnik-1", "vostok-1", "apollo-11", "soyuz-37", "james-webb"].includes(
        x.id,
      ),
    )
    .map((x) => ({
      ...x,
      category: "events",
      date: x.id === "apollo-11" ? "1969-07-20" : x.date,
    })),
  ...list("events", [
    [
      "Ảnh hố đen M87*",
      "EHT công bố ảnh đầu tiên về vùng bóng của một hố đen.",
      "https://eventhorizontelescope.org/",
      { date: "2019-04-10", crew: "Nhóm hợp tác Event Horizon Telescope" },
    ],
    [
      "Ảnh Sagittarius A*",
      "EHT công bố ảnh hố đen ở trung tâm Dải Ngân Hà.",
      "https://eventhorizontelescope.org/",
      { date: "2022-05-12", crew: "Nhóm hợp tác Event Horizon Telescope" },
    ],
    [
      "Ảnh khoa học đầu tiên từ Webb",
      "Webb công bố các quan sát đầu tiên, trong đó có trường sâu SMACS 0723.",
      nasa + "mission/webb/",
      { date: "2022-07-12", img: "webb", crew: "NASA, ESA, CSA và STScI" },
    ],
    [
      "Europa Clipper rời Trái Đất",
      "Tàu lên đường khảo sát vệ tinh băng Europa của Sao Mộc.",
      nasa + "mission/europa-clipper/",
      { date: "2024-10-14", crew: "Nhóm nhiệm vụ Europa Clipper" },
    ],
    [
      "Lần đầu quan sát sóng hấp dẫn",
      "Hai đài LIGO phát hiện tín hiệu từ sự kiện hợp nhất của hai hố đen.",
      "https://www.ligo.caltech.edu/page/press-release-gw150914",
      { date: "2015-09-14", crew: "LIGO Scientific Collaboration và Virgo" },
    ],
  ]),
].sort((a, b) => a.date.localeCompare(b.date));
const galleryRows = [
  [
    "Trái Đất qua Apollo 17",
    "earth",
    "as17-148-22727",
    "1972-12-07",
    "Máy ảnh Hasselblad",
    "Trái Đất",
    "Ảnh Blue Marble cho thấy lục địa, mây và các hệ thống thời tiết trên cùng một đĩa hành tinh.",
  ],
  [
    "Dấu chân Apollo 11",
    "footprint",
    "as11-40-5877",
    "1969-07-20 đến 21",
    "Máy ảnh Hasselblad",
    "Mặt Trăng",
    "Dấu chân in trong lớp vật liệu rời trên bề mặt, ghi lại hoạt động của phi hành đoàn.",
  ],
  [
    "Sao Hỏa qua Viking",
    "mars",
    "PIA00407",
    "Kỷ nguyên Viking",
    "Viking Orbiter",
    "Sao Hỏa",
    "Ảnh quỹ đạo hỗ trợ nghiên cứu địa hình và màu sắc bề mặt.",
  ],
  [
    "Sao Mộc qua Cassini",
    "jupiter",
    "PIA02873",
    "2000-12-07",
    "Cassini ISS",
    "Sao Mộc",
    "Ảnh khi bay qua Sao Mộc giúp quan sát các đai và vùng mây.",
  ],
  [
    "Sao Thổ qua Cassini",
    "saturn",
    "PIA21345",
    "Nhiệm vụ Cassini",
    "Cassini ISS",
    "Sao Thổ",
    "Quan sát hệ vành đai và khí quyển.",
  ],
  [
    "Sao Hải Vương qua Voyager 2",
    "neptune",
    "PIA01492",
    "1989-08",
    "Voyager 2 ISS",
    "Sao Hải Vương",
    "Ảnh từ lần bay qua Sao Hải Vương, cho thấy các cấu trúc mây.",
  ],
  [
    "Ảnh trường sâu Webb",
    "webb",
    "webb_first_deep_field",
    "2022-06-07",
    "James Webb NIRCam",
    "Thiên hà",
    "Dữ liệu hồng ngoại giúp nghiên cứu các thiên hà xa và sự tiến hóa của chúng.",
  ],
  [
    "Tinh vân qua Webb",
    "nebula",
    "carina_nebula",
    "2022",
    "James Webb NIRCam",
    "Tinh vân",
    "Dữ liệu hồng ngoại làm rõ các cấu trúc khí và bụi.",
  ],
];
export const gallery = galleryRows.map(
  ([name, img, id, date, instrument, target, summary]) =>
    make("gallery", name, summary, photo(id), {
      img,
      date,
      instrument,
      target,
      photo: photo(id),
    }),
);
gallery.push(
  make(
    "gallery",
    "Phim tư liệu Apollo 11",
    "Hồ sơ của NASA về chuyến đi bộ đầu tiên trên Mặt Trăng, có phim tư liệu và bản chép lời.",
    "https://www.nasa.gov/history/apollo-11-moonwalk/",
    {
      img: "apollo",
      date: "1969-07-20",
      instrument: "Máy quay truyền hình Apollo",
      target: "Mặt Trăng",
      video: "https://www.nasa.gov/history/apollo-11-moonwalk/",
    },
  ),
);
export const entries = [
  ...planets,
  ...moons,
  ...exos,
  ...universe,
  ...deep,
  ...uap,
  ...missions,
  ...people,
  ...events,
  ...gallery,
];
export const glossary = [
  [
    "Đơn vị thiên văn (AU)",
    "Xấp xỉ khoảng cách trung bình từ Trái Đất đến Mặt Trời, bằng 149.597.870,7 km.",
  ],
  [
    "Năm ánh sáng",
    "Khoảng cách ánh sáng truyền trong chân không trong một năm Julius, khoảng 9,46 nghìn tỷ km.",
  ],
  [
    "Vùng có thể sống được",
    "Khoảng cách quanh sao mà nước lỏng có thể tồn tại trên bề mặt một hành tinh có khí quyển phù hợp.",
  ],
  [
    "Quá cảnh",
    "Khi thiên thể đi qua trước mặt một nguồn sáng theo góc nhìn của người quan sát.",
  ],
  [
    "Dịch chuyển đỏ",
    "Sự kéo dài bước sóng ánh sáng. Dịch chuyển đỏ của nhiều thiên hà phản ánh sự giãn nở vũ trụ.",
  ],
  ["Ngoại quyển", "Vùng khí rất thưa ngoài cùng của khí quyển."],
  ["Quỹ đạo", "Đường một vật đi theo dưới tác dụng của lực hấp dẫn."],
  [
    "Chân trời sự kiện",
    "Ranh giới mà tín hiệu phát ra phía trong không thể đến người quan sát ở rất xa hố đen.",
  ],
];

const supplementalPhotos = {
  "solar/phobos": ["phobos", "GSFC_20171208_Archive_e000505"],
  "solar/deimos": ["deimos", "PIA22250"],
  "solar/io": ["io", "PIA25697"],
  "solar/europa": ["europa", "PIA21431"],
  "solar/ganymede": ["ganymede", "PIA24681"],
  "solar/callisto": ["callisto", "PIA03456"],
  "solar/titan": ["titan", "PIA03571"],
  "solar/enceladus": ["enceladus", "PIA17129"],
  "solar/triton": ["triton", "PIA02247"],
  "exoplanets/kepler-186-f": [
    "kepler186",
    "PIA17999",
    "Minh họa khoa học · NASA Ames, SETI Institute và JPL-Caltech",
  ],
  "deep/thien-ha-andromeda": ["galaxy", "PIA04921"],
  "deep/m87": [
    "m87galaxy",
    "PIA23122",
    "Thiên hà M87 qua Spitzer và tư liệu EHT",
  ],
  "deep/dai-ngan-ha": ["milkyway", "PIA17009"],
  "missions/explorer-1": ["explorer", "PIA04601"],
  "missions/space-shuttle": ["shuttle", "8111969"],
  "missions/cassini-huygens": ["cassini", "PIA04603"],
  "missions/perseverance": ["rover", "PIA24542"],
  "missions/james-webb": ["webbtelescope", "GSFC_20171208_Archive_e001653"],
  "missions/orion-va-artemis-i": ["orion", "art001e000255 FD5"],
  "missions/europa-clipper": ["clipper", "KSC-20241014-SPX02_0004"],
  "astronauts/neil-armstrong": ["armstrong", "as11-37-5528"],
  "astronauts/buzz-aldrin": ["aldrin", "as11-36-5390"],
  "astronauts/michael-collins": ["collins", "S69-31742"],
  "astronauts/alan-shepard": ["shepard", "S71-52263"],
  "astronauts/john-glenn": ["glenn", "S62-05540"],
  "astronauts/sally-ride": ["ride", "S84-37256"],
  "events/europa-clipper-roi-trai-dat": ["clipper", "KSC-20241014-SPX02_0004"],
};
const moonFacts = {
  phobos: [
    22.2,
    "1,066 × 10¹⁶ kg",
    "≈ −40 °C (ban ngày)",
    0.0057,
    227.9,
    "7 giờ 39 phút",
    "7 giờ 39 phút quanh Sao Hỏa",
    "Đá xốp với bề mặt đầy hố va chạm. Nguồn gốc vẫn đang được nghiên cứu.",
  ],
  deimos: [
    12.4,
    "1,48 × 10¹⁵ kg",
    "Biến thiên theo địa hình và ánh sáng",
    0.003,
    227.9,
    "30 giờ 18 phút",
    "30 giờ 18 phút quanh Sao Hỏa",
    "Đá tối màu với lớp vật liệu rời trên bề mặt. Nguồn gốc chưa rõ.",
  ],
  io: [
    3643,
    "8,93 × 10²² kg",
    "≈ −130 °C ở vùng ngoài các điểm nóng",
    1.8,
    778.6,
    "1,77 ngày",
    "1,77 ngày quanh Sao Mộc",
    "Lõi kim loại, lớp phủ đá và khí quyển lưu huỳnh dioxide rất mỏng.",
  ],
  europa: [
    3122,
    "4,80 × 10²² kg",
    "≈ −160 °C (bề mặt)",
    1.315,
    778.6,
    "3,55 ngày",
    "3,55 ngày quanh Sao Mộc",
    "Vỏ băng, đại dương có thể chứa nước mặn, lớp phủ đá và ngoại quyển oxy rất thưa.",
  ],
  ganymede: [
    5268,
    "1,482 × 10²³ kg",
    "≈ −160 °C (trung bình)",
    1.428,
    778.6,
    "7,15 ngày",
    "7,15 ngày quanh Sao Mộc",
    "Kết hợp đá và băng với lõi kim loại. Dữ liệu hỗ trợ khả năng tồn tại đại dương ngầm.",
  ],
  callisto: [
    4821,
    "1,076 × 10²³ kg",
    "≈ −139 °C (trung bình)",
    1.235,
    778.6,
    "16,69 ngày",
    "16,69 ngày quanh Sao Mộc",
    "Bề mặt băng đá rất cổ và ngoại quyển carbon dioxide mỏng.",
  ],
  titan: [
    5149,
    "1,345 × 10²³ kg",
    "≈ −179 °C",
    1.352,
    1433.5,
    "15,95 ngày",
    "15,95 ngày quanh Sao Thổ",
    "Vật chất giàu băng, đại dương nước có thể nằm dưới vỏ. Bề mặt có hồ hydrocarbon lỏng.",
  ],
  enceladus: [
    504,
    "1,080 × 10²⁰ kg",
    "≈ −200 °C (vùng lạnh)",
    0.113,
    1433.5,
    "1,37 ngày",
    "1,37 ngày quanh Sao Thổ",
    "Vỏ băng, nước lỏng dưới bề mặt và lõi đá.",
  ],
  triton: [
    2707,
    "2,14 × 10²² kg",
    "≈ −235 °C",
    0.779,
    4495.1,
    "5,88 ngày",
    "5,88 ngày quanh Sao Hải Vương",
    "Băng nitơ trên bề mặt và khí quyển thưa. Quỹ đạo nghịch gợi ý Triton từng bị Sao Hải Vương bắt giữ.",
  ],
};
for (const e of entries) {
  const attachment = supplementalPhotos[e.category + "/" + e.id];
  if (attachment) {
    const [img, id, credit] = attachment;
    Object.assign(e, { img, photo: photo(encodeURIComponent(id)), credit });
  }
  if (e.category === "solar" && e.parent) {
    const [diameter, mass, temp, g, distance, rotation, period, structure] =
      moonFacts[e.id];
    Object.assign(e, {
      diameter,
      mass,
      temp,
      g,
      distance,
      rotation,
      period,
      structure,
      discovery: e.summary,
      life: [
        "europa",
        "enceladus",
        "titan",
        "ganymede",
        "callisto",
        "triton",
      ].includes(e.id)
        ? "Các điều kiện dưới bề mặt đang được nghiên cứu. Chưa phát hiện sự sống."
        : "Chưa phát hiện dấu hiệu của sự sống.",
    });
  }
}

const esoPhotos = {
  "deep/m87": ["m87", "eso1907a", "Ảnh vô tuyến · EHT Collaboration"],
  "deep/sagittarius-a": [
    "sgra",
    "eso2208-eht-mwa",
    "Ảnh vô tuyến · EHT Collaboration",
  ],
  "events/anh-ho-den-m87": [
    "m87",
    "eso1907a",
    "Ảnh vô tuyến · EHT Collaboration",
  ],
  "events/anh-sagittarius-a": [
    "sgra",
    "eso2208-eht-mwa",
    "Ảnh vô tuyến · EHT Collaboration",
  ],
  "exoplanets/proxima-centauri-b": [
    "proxima",
    "eso1629a",
    "Minh họa khoa học · ESO / M. Kornmesser",
  ],
  "exoplanets/trappist-1-e": [
    "trappist",
    "eso1706a",
    "Minh họa hệ TRAPPIST-1 · ESO / M. Kornmesser",
  ],
};
for (const e of entries) {
  const asset = esoPhotos[e.category + "/" + e.id];
  if (asset) {
    const [img, id, credit] = asset;
    Object.assign(e, {
      img,
      photo: "https://www.eso.org/public/images/" + id + "/",
      credit,
    });
  }
}

const nasaVideo = (id) =>
  "https://images-assets.nasa.gov/video/" +
  encodeURIComponent(id) +
  "/" +
  encodeURIComponent(id) +
  "~mobile.mp4";
const videos = [
  [
    "apollo-11",
    "Phim tư liệu Apollo 11",
    "Apollo_11_moonwalk_montage_720p",
    "1969-07-20",
    "Máy quay truyền hình Apollo",
    "Mặt Trăng",
    "Đoạn phim và âm thanh ghi lại các hoạt động của phi hành đoàn trên bề mặt Mặt Trăng.",
    "apollo",
  ],
  [
    "perseverance",
    "Perseverance hạ cánh",
    "JPL-20210218-M2020f-0003-Perseverance Landing Wrap v2",
    "2021-02-18",
    "Tư liệu truyền thông NASA/JPL",
    "Sao Hỏa",
    "Video NASA giới thiệu cuộc hạ cánh của robot Perseverance tại hố Jezero.",
    "rover",
  ],
  [
    "orion-va-artemis-i",
    "Artemis I rời bệ phóng",
    "Artemis I Launches to the Moon (Official NASA Recap)",
    "2022-11-16",
    "Máy quay NASA",
    "Trái Đất",
    "NASA tổng kết sự kiện phóng Artemis I lên hành trình vòng quanh Mặt Trăng.",
    "orion",
  ],
];
for (const [
  mission,
  name,
  id,
  date,
  instrument,
  target,
  summary,
  img,
] of videos) {
  const video = nasaVideo(id),
    reference = photo(encodeURIComponent(id));
  const existing = entries.find(
    (e) => e.category === "gallery" && e.name === name,
  );
  if (existing) Object.assign(existing, { videoFile: video, video: reference });
  else {
    const media = make("gallery", name, summary, reference, {
      img,
      date,
      instrument,
      target,
      video: reference,
      videoFile: video,
      photo: entries.find((e) => e.category === "missions" && e.id === mission)
        ?.photo,
    });
    gallery.push(media);
    entries.push(media);
  }
  for (const e of entries.filter(
    (e) => ["missions", "events"].includes(e.category) && e.id === mission,
  ))
    Object.assign(e, { video: reference, videoFile: video });
}
