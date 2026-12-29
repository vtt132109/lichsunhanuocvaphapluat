// Căn cứ trong sách cho từng ý trả lời. Mỗi chỗ: [trang, d|g|c = đầu|giữa|cuối trang, dòng cần tìm].
// Số 0 đứng đầu: sách không có mục riêng, ý trả lời được tổng hợp từ các chỗ đó.
// a = [vế của đề, các bước dàn ý liên quan]; o, f ứng với TOPICS[i].o, TOPICS[i].f theo đúng thứ tự.
const REFS = [
{
  a: [["Đặc trưng của nhà nước", [0, 1]], ["Chức năng của nhà nước", [2, 3, 4]], ["Ý nghĩa của việc nghiên cứu", [5, 6]]],
  o: [
    [[31, "c", "Nhà nước là tổ chức quyền lực đặc biệt của xã hội"]],
    [[32, "d", "Nhà nước có quyền lực đặc biệt (quyền lực nhà nước)"], [32, "c", "Nhà nước thực hiện việc quản lí dân cư theo lãnh thổ"], [33, "d", "Nhà nước thực thi chủ quyền quốc gia"], [33, "g", "Nhà nước ban hành pháp luật, dùng pháp luật làm công cụ quản lí xã hội"], [33, "c", "Nhà nước quy định và thực hiện việc thu thuế, phát hành tiền"]],
    [[87, "c", "Mặc dù được diễn đạt theo nhiều cách khác nhau, song nhìn chung"], [88, "d", "Giữa chức năng và nhiệm vụ của nhà nước vừa có sự thống nhất"], [88, "g", "cần phân biệt chức năng của nhà nước với vai trò của nhà nước"]],
    [[89, "g", "Chức năng nhà nước được thực hiện thông qua các hình thức cơ bản"], [90, "g", "có hai phương pháp cơ bản là giáo dục, thuyết phục và cưỡng chế"], [90, "c", "Căn cứ vào phạm vi hoạt động của nhà nước"], [91, "g", "Căn cứ vào hoạt động của nhà nước trong các lĩnh vực xã hội"]],
    [[101, "c", "4.1. Chức năng kinh tế"], [103, "g", "4.2. Chức năng chính trị"], [103, "c", "4.3. Chức năng xã hội"], [107, "d", "4.4. Chức năng bảo vệ trật tự pháp luật, quyền và lợi ích"], [108, "d", "4.5. Chức năng bảo vệ đất nước"], [108, "c", "4.6. Chức năng quan hệ với các nước khác"]],
    [0, [33, "c", "Nhà nước là tổ chức duy nhất có quyền ban hành pháp luật"], [33, "c", "Thuế là khoản tiền hay hiện vật mà người dân buộc phải nộp"]],
    [0, [89, "d", "chức năng của nhà nước cũng là sự thể hiện bản chất của nhà nước"], [116, "d", "Chức năng, nhiệm vụ của nhà nước được thực hiện thông qua bộ máy nhà nước"]],
  ],
  f: [
    [0, [32, "g", "quyền lực nhà nước là quyền lực đặc biệt, bao trùm đời sống xã hội"]],
    [[33, "c", "Thuế là khoản tiền hay hiện vật mà người dân buộc phải nộp"], [34, "d", "Chỉ nhà nước mới có quyền quy định và thực hiện việc thu thuế"]],
    [[94, "d", "Sự thay đổi về số lượng chức năng nhà nước còn thể hiện ở việc mất đi"]],
  ],
},
{
  a: [["Các hình thức chính thể", [1, 2, 3, 4, 5]], ["Ý nghĩa của việc nghiên cứu", [6]]],
  o: [
    [[137, "g", "Nói một cách cụ thể, nói đến hình thức nhà nước"], [137, "c", "khái niệm chung được hình thành từ ba yếu tố cụ thể"]],
    [[137, "c", "Hình thức chính thể là cách thức và trình tự thành lập cơ quan cao nhất"], [138, "d", "quyền lực tối cao của nhà nước được trao cho cơ quan nào"]],
    [[138, "d", "Quân chủ là chính thể mà trong đó quyền lực tối cao của nhà nước"], [138, "c", "Quân chủ tuyệt đối là chính thể mà trong đó nhà vua có"], [138, "c", "Quân chủ hạn chế là chính thể mà trong đó nhà vua chỉ nắm"], [145, "d", "Chính thể quân chủ đại diện đẳng cấp hình thành ở các nước"], [145, "c", "Chính thể quân chủ nhị hợp có các đặc trưng cơ bản sau"], [146, "g", "Chính thể quân chủ đại nghị (quân chủ nghị viện) có một số"]],
    [[139, "d", "Cộng hoà là chính thể mà trong đó quyền lực cao nhất của"], [139, "g", "Cộng hoà quý tộc là chính thể mà trong đó quyền bầu cử cơ quan"], [139, "g", "Cộng hoà dân chủ là chính thể mà trong đó quyền bầu cử cơ quan tối"]],
    [[149, "c", "Cộng hoà tổng thống là hình thức tổ chức bộ máy nhà nước"], [150, "d", "trong bộ máy nhà nước không có chức vụ thủ tướng"], [150, "c", "Cộng hoà đại nghị (cộng hoà nghị viện) là hình thức chính"], [151, "d", "Tổng thống do nghị viện bầu ra"], [152, "d", "Cộng hoà hỗn hợp (cộng hoà lưỡng tính)"]],
    [[158, "g", "Hình thức chính thể của Nhà nước Việt Nam là cộng hoà dân chủ nhân dân"]],
    [0, [143, "c", "hình thức nhà nước phụ thuộc vào điều kiện kinh tế - xã hội của đất nước"]],
  ],
  f: [
    [[146, "g", "Quyền lực của nhà vua bị hạn chế trong cả ba lĩnh vực"], [146, "c", "nhà vua “ngự trị nhưng không cai trị”"]],
    [[146, "g", "Quyền lực của nhà vua chỉ mang tính chất hình thức, nghi"], [146, "c", "Chính phủ được hình thành bằng con đường nghị viện"], [151, "d", "Tổng thống do nghị viện bầu ra"], [151, "c", "Nghị viện có quyền lực tối cao, chính phủ do nghị viện lập"]],
    [[124, "d", "Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp"], [158, "g", "Hình thức chính thể của Nhà nước Việt Nam là cộng hoà dân chủ nhân dân"]],
  ],
},
{
  a: [["Hai khái niệm", [0]], ["Ý 1: thống nhất", [1]], ["Ý 2: hình thức quy định bộ máy", [2]], ["Ý 3: bộ máy thể hiện hình thức và tác động trở lại", [3]], ["Ý 4: không đồng nhất", [4]], ["Liên hệ Việt Nam", [5]]],
  o: [
    [[111, "g", "bộ máy nhà nước là hệ thống các cơ quan nhà nước từ trung ương tới địa phương"], [137, "g", "hình thức nhà nước là cách thức tổ chức quyền lực nhà nước và phương pháp"]],
    [0, [112, "c", "Cơ quan nhà nước nhân danh và sử dụng quyền lực nhà nước"], [137, "g", "hình thức nhà nước nói lên cách thức tổ chức, thực hiện quyền lực ấy"]],
    [0, [137, "c", "Hình thức chính thể là cách thức và trình tự thành lập cơ quan cao nhất"], [140, "g", "Hình thức cấu trúc nhà nước là cách thức tổ chức quyền lực"], [141, "d", "nhà nước đơn nhất có đặc điểm cơ bản là"], [141, "g", "nhà nước liên bang có đặc điểm cơ bản là"], [142, "c", "chế độ chính trị là tổng thể các phương pháp mà nhà nước sử dụng"], [143, "d", "Trong chế độ chính trị dân chủ, nhà nước sử dụng các phương pháp dân chủ"], [150, "d", "trong bộ máy nhà nước không có chức vụ thủ tướng"]],
    [0, [118, "c", "Việc thực hiện quyền lực tối cao của nhà nước được chuyển dần từ một người"], [138, "d", "quyền lực tối cao của nhà nước được trao cho cơ quan nào"], [145, "c", "nghị viện nắm quyền lập pháp và nhà vua nắm quyền hành pháp"]],
    [0, [115, "d", "tùy theo đặc điểm cụ thể, có thể tổ chức 2, 3 thậm chí 4 cấp chính quyền địa phương"], [120, "g", "tổ chức và hoạt động của bộ máy nhà nước phụ thuộc vào nhiều yếu tố"], [123, "g", "có thể có ba mô hình áp dụng nguyên tắc này trong tổ chức"]],
    [[132, "d", "Quốc hội là cơ quan đại biểu cao nhất của nhân dân"], [158, "g", "Hình thức chính thể của Nhà nước Việt Nam là cộng hoà dân chủ nhân dân"], [159, "d", "Hình thức cấu trúc của Nhà nước Việt Nam hiện nay là nhà nước đơn nhất"], [159, "g", "Chế độ chính trị của Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam"]],
    [0, [134, "d", "Hoàn thiện bộ máy nhà nước là hoạt động phải được tiến hành thường xuyên"]],
  ],
  f: [
    [0, [111, "g", "bộ máy nhà nước là hệ thống các cơ quan nhà nước từ trung ương tới địa phương"], [137, "g", "hình thức nhà nước là cách thức tổ chức quyền lực nhà nước và phương pháp"]],
    [0, [137, "c", "Hình thức chính thể là cách thức và trình tự thành lập cơ quan cao nhất"], [141, "d", "nhà nước đơn nhất có đặc điểm cơ bản là"], [141, "g", "nhà nước liên bang có đặc điểm cơ bản là"]],
    [0, [145, "c", "nghị viện nắm quyền lập pháp và nhà vua nắm quyền hành pháp"]],
    [0, [141, "d", "nhà nước đơn nhất có đặc điểm cơ bản là"], [159, "d", "Hình thức cấu trúc của Nhà nước Việt Nam hiện nay là nhà nước đơn nhất"]],
    [[123, "g", "có thể có ba mô hình áp dụng nguyên tắc này trong tổ chức"], [150, "d", "trong bộ máy nhà nước không có chức vụ thủ tướng"], [152, "d", "Cộng hoà hỗn hợp (cộng hoà lưỡng tính)"]],
  ],
},
{
  a: [["Các hình thức pháp luật", [0, 1, 2, 3]], ["Yếu tố quyết định hình thức pháp luật", [4]]],
  o: [
    [[295, "g", "Hình thức bên trong của pháp luật là cơ cấu bên trong của nó"], [295, "c", "Hình thức bên ngoài của pháp luật là dáng vẻ bề ngoài"], [296, "d", "những hình thức là tập quán pháp, tiền lệ pháp và văn bản"]],
    [[298, "d", "Tập quán pháp là những tập quán của cộng đồng được nhà nước thừa nhận"], [298, "c", "tập quán pháp thể hiện sự chấp nhận của nhà nước đối với một thói quen"], [299, "d", "Nhà nước thừa nhận tập quán thành tập quán pháp bằng nhiều cách thức"], [299, "g", "tập quán pháp có hạn chế là không xác định, tản mạn"]],
    [[299, "c", "Tiền lệ pháp là những bản án, quyết định của chủ thể có thẩm quyền"], [300, "g", "Trên thực tế có hai loại án lệ"], [301, "g", "Với ưu điểm là linh hoạt, hợp lí, phù hợp với thực tiễn"]],
    [[301, "c", "Văn bản quy phạm pháp luật là văn bản do các chủ thể có thẩm quyền ban hành"], [302, "d", "Với những ưu điểm như chính xác, rõ ràng, minh bạch"]],
    [0, [295, "c", "hình thức của pháp luật được hiểu là yếu tố chứa đựng"], [297, "d", "trong các điều kiện hoàn cảnh kinh tế xã hội khác nhau cũng có thể có các loại nguồn"], [297, "g", "Trong điều kiện hợp tác quốc tế ngày càng sâu rộng"], [298, "c", "nhằm đáp ứng nhu cầu quản lí của nhà nước, trong khi chưa có"], [299, "d", "Tùy điều kiện, hoàn cảnh của đất nước mà nhà nước thừa nhận"], [302, "d", "việc sử dụng loại nguồn này trên thực tế còn tùy thuộc vào điều kiện hoàn cảnh, truyền thống"]],
    [[306, "c", "Văn bản quy phạm pháp luật là nguồn chủ yếu và quan trọng nhất"], [312, "c", "Việt Nam đã chính thức thừa nhận tập quán pháp là một loại"], [314, "d", "Luật tổ chức toà án nhân dân năm 2014 đã chính thức thừa nhận"]],
    [0, [299, "g", "tập quán pháp đóng vai trò là nguồn bổ sung cho các văn bản"], [303, "d", "Pháp luật các nước thường có quy định ưu tiên áp dụng văn bản quy phạm pháp luật"]],
  ],
  f: [
    [[314, "d", "án lệ ở Việt Nam được hình thành trước hết trong quá trình toà án"]],
    [[300, "g", "Trên thực tế có hai loại án lệ"]],
    [[303, "d", "Pháp luật các nước thường có quy định ưu tiên áp dụng văn bản quy phạm pháp luật"]],
  ],
},
{
  a: [["Cơ cấu của quy phạm pháp luật", [1, 2, 3, 4]], ["Phân loại quy phạm pháp luật", [6]]],
  o: [
    [[324, "d", "pháp luật được tạo nên chủ yếu là từ các quy phạm pháp luật"], [328, "c", "Quy phạm pháp luật là quy tắc xử sự chung do nhà nước đặt ra"]],
    [[329, "d", "Một số nhà khoa học cho rằng quy phạm pháp luật có ba bộ phận"], [329, "c", "bộ phận giả định, bộ phận quy định, bộ phận chế tài hoặc biện pháp tác động khác"]],
    [[330, "d", "2.1. Giả định: là bộ phận của quy phạm pháp luật nêu lên"], [330, "d", "Giả định là bộ phận không thể thiếu của quy phạm pháp luật"], [331, "d", "phạm pháp luật phải rõ ràng, chính xác, sát với tình hình thực tế"]],
    [[332, "d", "2.2. Quy định: là bộ phận của quy phạm pháp luật nêu lên"], [332, "g", "Bộ phận quy định của quy phạm pháp luật được coi là phần cốt lõi"], [333, "d", "Những mệnh lệnh, chỉ dẫn của nhà nước trong bộ phận quy định"]],
    [[333, "g", "2.3. Chế tài: là bộ phận của quy phạm pháp luật quy định các"], [334, "c", "chế tài các quy phạm pháp luật được chia thành các nhóm"], [334, "c", "Chế tài cố định là chế tài trong đó nêu chính xác, cụ thể"], [335, "d", "luật nhà nước còn dự kiến, chỉ dẫn cả các biện pháp khác"]],
    [[336, "g", "3.1. Quy phạm pháp luật có thể được trình bày trực tiếp"], [337, "d", "3.2. Quy phạm pháp luật có thể được trình bày theo cách viện dẫn đến điều cụ thể"], [337, "g", "3.3. Quy phạm pháp luật có thể được trình bày theo cách viện dẫn không cụ thể"]],
    [[338, "d", "Căn cứ vào đối tượng điều chỉnh và phương pháp điều chỉnh"], [338, "d", "Phụ thuộc vào hình thức mệnh lệnh nêu trong bộ phận quy định"], [338, "g", "Phụ thuộc vào cách thức xử sự nêu trong bộ phận quy định"], [339, "d", "Căn cứ vào nội dung, tác dụng của quy phạm pháp luật"], [339, "d", "Căn cứ vào tính chất của lĩnh vực quan hệ xã hội"]],
    [[324, "g", "Nghiên cứu lí luận về quy phạm pháp luật có ý nghĩa rất lớn"]],
  ],
  f: [
    [[330, "d", "Giả định là bộ phận không thể thiếu của quy phạm pháp luật"], [337, "d", "Với cách trình bày này có thể trình bày một quy phạm pháp luật trong nhiều điều luật"]],
    [[336, "c", "Cũng có thể trình bày nhiều quy phạm pháp luật trong cùng một điều luật"], [337, "d", "Với cách trình bày này có thể trình bày một quy phạm pháp luật trong nhiều điều luật"]],
    [[333, "c", "Cũng có quan niệm cho rằng, chế tài nên hiểu theo nghĩa rộng"], [335, "d", "Các biện pháp pháp lí bất lợi, nhưng không mang tính trừng phạt"]],
  ],
},
{
  a: [["Thành phần của quan hệ pháp luật", [0, 1, 2, 3]], ["Thành phần của sự kiện pháp lí", [4]], ["Vai trò của sự kiện pháp lí", [5]]],
  o: [
    [[387, "d", "quan hệ pháp luật là quan hệ xã hội được pháp luật điều chỉnh trong đó"], [389, "c", "Cơ cấu của quan hệ pháp luật bao gồm chủ thể, nội dung và khách thể"]],
    [[389, "c", "Chủ thể quan hệ pháp luật là cá nhân, tổ chức đáp ứng được"], [390, "c", "Năng lực pháp luật là khả năng có quyền, nghĩa vụ pháp lí do"], [391, "g", "Năng lực hành vi pháp luật là khả năng mà nhà nước thừa nhận"], [392, "c", "Chủ thể của quan hệ pháp luật bao gồm cá nhân và tổ chức"]],
    [[396, "c", "Nội dung của quan hệ pháp luật bao gồm quyền và nghĩa vụ"], [397, "d", "Quyền chủ thể là khả năng của chủ thể được xử sự theo"], [397, "g", "Quyền chủ thể bao gồm những khả năng sau"], [397, "c", "Nghĩa vụ chủ thể là cách xử sự mà chủ thể buộc phải thực hiện"], [398, "d", "Nghĩa vụ pháp lí bao gồm những sự cần thiết phải xử sự sau"], [398, "g", "Quyền và nghĩa vụ trong một quan hệ pháp luật luôn có sự"]],
    [[399, "c", "Tóm lại, khách thể của quan hệ pháp luật là yếu tố làm cho"], [400, "d", "Khách thể quan hệ pháp luật rất đa dạng tuỳ thuộc vào từng"], [400, "g", "Khách thể của quan hệ pháp luật phản ánh vấn đề lợi ích"]],
    [[402, "d", "Sự kiện pháp lí là sự kiện thực tế mà khi chúng xảy ra"], [402, "d", "một sự kiện thực tế được coi là sự kiện pháp lí chỉ khi chúng được pháp luật quy định"], [402, "c", "Dựa vào tiêu chuẩn ý chí, sự kiện pháp lí được chia thành"], [403, "d", "Dựa vào số lượng sự kiện thực tế tạo thành sự kiện pháp lí"]],
    [[401, "c", "để có quan hệ pháp luật nảy sinh trong thực tế, thì cần có sự kiện pháp lí"], [402, "g", "Cùng một sự kiện pháp lí nhưng có thể làm phát sinh"], [402, "g", "căn cứ pháp lí xác định thời điểm quan hệ pháp luật phát sinh"]],
    [0, [396, "c", "trong quan hệ mua bán tài sản giữa hai công ty A và B"], [399, "c", "trong quan hệ pháp luật mua bán tài sản, khách thể là quyền sở hữu tài sản"]],
  ],
  f: [
    [[389, "c", "Cơ cấu của quan hệ pháp luật bao gồm chủ thể, nội dung và khách thể"], [401, "c", "để có quan hệ pháp luật nảy sinh trong thực tế, thì cần có sự kiện pháp lí"]],
    [0, [402, "d", "Sự kiện pháp lí là sự kiện thực tế mà khi chúng xảy ra"], [402, "d", "một sự kiện thực tế được coi là sự kiện pháp lí chỉ khi chúng được pháp luật quy định"]],
    [[396, "c", "Nội dung của quan hệ pháp luật bao gồm quyền và nghĩa vụ"], [399, "c", "Tóm lại, khách thể của quan hệ pháp luật là yếu tố làm cho"]],
    [[391, "g", "đứa trẻ được thừa kế tài sản khi bố, mẹ chết"]],
    [[395, "c", "Những tổ chức hợp pháp nhưng không thỏa mãn các điều kiện"], [396, "d", "các tổ hợp tác, hộ gia đình, các doanh nghiệp tư nhân"]],
    [[402, "c", "Sự biến là những hiện tượng xảy ra nằm ngoài ý chí của con"], [403, "d", "Hành vi là những xử sự của con người, biểu hiện dưới dạng"]],
  ],
},
{
  a: [["4 hình thức thực hiện pháp luật", [0, 1]], ["Trường hợp cần áp dụng pháp luật", [3]], ["Quan hệ giữa áp dụng với 3 hình thức còn lại", [4]], ["Tương tự pháp luật", [5]]],
  o: [
    [[405, "c", "Thực hiện pháp luật là hành vi thực tế, hợp pháp, có mục đích"]],
    [[406, "g", "Tuân theo pháp luật (tuân thủ pháp luật) là hình thức thực"], [406, "c", "Thi hành pháp luật (chấp hành pháp luật) là hình thức thực"], [407, "d", "Sử dụng pháp luật (vận dụng pháp luật) là hình thức"], [407, "g", "Áp dụng pháp luật là hình thức thực hiện pháp luật của các cơ quan nhà nước"]],
    [[409, "d", "Áp dụng pháp luật là hoạt động mang tính quyền lực nhà nước"], [409, "c", "Áp dụng pháp luật được tiến hành theo trình tự, thủ tục do"], [410, "d", "Áp dụng pháp luật là hoạt động cá biệt hoá quy phạm pháp luật"], [410, "g", "Áp dụng pháp luật là hoạt động có tính sáng tạo"], [411, "d", "áp dụng pháp luật là hoạt động do các chủ thể có thẩm quyền"], [413, "g", "toàn bộ quy trình áp dụng pháp luật thành bốn giai đoạn"]],
    [[411, "d", "Khi quyền và nghĩa vụ pháp lí của chủ thể không mặc nhiên"], [411, "g", "Khi xảy ra tranh chấp về quyền và nghĩa vụ pháp lí giữa các"], [411, "c", "Khi cần phải áp dụng các chế tài pháp luật đối với chủ thể"], [412, "d", "Khi cần áp dụng các biện pháp cưỡng chế nhà nước trong các trường hợp khác"], [412, "g", "Khi cần kiểm tra, giám sát việc thực hiện quyền và nghĩa vụ"], [412, "c", "Khi cần phải xác định sự tồn tại hay không tồn tại của một"]],
    [[408, "g", "Trong tất cả các trường hợp đó đều đòi hỏi sự can thiệp"], [408, "c", "các chủ thể có thẩm quyền phải thực hiện đầy đủ, đúng đắn quyền hạn"], [409, "d", "áp dụng pháp luật vừa là một hình thức thực hiện pháp luật, vừa là một biện"]],
    [[416, "g", "Áp dụng pháp luật tương tự là hoạt động giải quyết các vụ"], [416, "c", "Áp dụng tương tự quy phạm pháp luật là giải quyết vụ việc"], [417, "d", "Áp dụng tương tự pháp luật là giải quyết một vụ việc thực tế"], [417, "g", "Để áp dụng pháp luật tương tự, cần đáp ứng các điều kiện"], [417, "c", "Áp dụng pháp luật tương tự cần được xác định là giải pháp"]],
    [[406, "d", "Việc thực hiện pháp luật có ý nghĩa to lớn trong đời sống"], [410, "c", "có thẩm quyền phải có ý thức pháp luật cao, có kinh nghiệm thực"]],
  ],
  f: [
    [[407, "g", "Áp dụng pháp luật là hình thức thực hiện pháp luật của các cơ quan nhà nước"], [409, "d", "Hoạt động áp dụng pháp luật chỉ do các cơ quan nhà nước, tổ"]],
    [[407, "d", "Sử dụng pháp luật (vận dụng pháp luật) là hình thức"], [411, "g", "quyết định công nhận quan hệ vợ, chồng đối với anh A và chị B"]],
    [[301, "c", "Văn bản quy phạm pháp luật là văn bản do các chủ thể có thẩm quyền ban hành"], [415, "d", "Văn bản áp dụng pháp luật là văn bản do chủ thể có thẩm"], [415, "c", "Văn bản áp dụng pháp luật được áp dụng một lần trong thực"]],
  ],
},
{
  a: [["Các yếu tố cấu thành vi phạm pháp luật", [0, 1, 2, 3]], ["Quan hệ giữa vi phạm pháp luật và trách nhiệm pháp lí", [5, 6]]],
  o: [
    [[423, "c", "Vi phạm pháp luật là hành vi thực tế của con người"], [424, "d", "Vi phạm pháp luật là hành vi trái pháp luật"], [424, "c", "Vi phạm pháp luật do chủ thể có năng lực trách nhiệm pháp lí"], [425, "c", "Vi phạm pháp luật luôn chứa đựng lỗi của chủ thể"], [426, "c", "vi phạm pháp luật là hành vi trái pháp luật, có lỗi, do chủ thể có năng lực"], [426, "c", "Cấu thành vi phạm pháp luật là toàn bộ những yếu tố"]],
    [[427, "d", "Mặt khách quan của vi phạm pháp luật là toàn bộ những"], [427, "g", "Hậu quả là kết quả trực tiếp của hành vi trái pháp luật"], [440, "g", "Mối quan hệ nhân quả giữa hành vi trái pháp luật và thiệt hại"]],
    [[428, "d", "Mặt chủ quan của vi phạm pháp luật là toàn bộ diễn biến tâm lí"], [428, "d", "Lỗi cố ý trực tiếp có đặc trưng"], [428, "g", "Lỗi cố ý gián tiếp có đặc trưng"], [428, "g", "Lỗi vô ý vì quá tự tin có đặc trưng"], [428, "c", "Lỗi vô ý do cẩu thả có đặc trưng"], [429, "d", "Động cơ vi phạm là động lực bên trong thúc đẩy chủ thể thực"], [429, "g", "Mục đích vi phạm pháp luật là kết quả trong ý thức mà chủ"]],
    [[429, "c", "Chủ thể của vi phạm pháp luật là những cá nhân hay tổ chức"], [430, "d", "Khách thể của vi phạm pháp luật là những quan hệ xã hội"], [430, "g", "Cần phân biệt khách thể của vi phạm pháp luật với đối tượng tác động"]],
    [0, [426, "c", "Cấu thành vi phạm pháp luật là toàn bộ những yếu tố"]],
    [[433, "g", "trách nhiệm pháp lí là sự bắt buộc phải gánh chịu hậu quả pháp lí bất lợi do vi phạm"], [433, "g", "Trách nhiệm pháp lí theo nghĩa này có một số đặc điểm sau đây"], [434, "c", "ứng với bốn loại vi phạm pháp luật là bốn loại trách nhiệm pháp lí"]],
    [0, [433, "g", "Trách nhiệm pháp lí luôn gắn liền vi phạm pháp luật"], [434, "c", "ứng với bốn loại vi phạm pháp luật là bốn loại trách nhiệm pháp lí"], [435, "d", "nếu chủ thể đã gánh chịu trách nhiệm hình sự thì không phải chịu trách nhiệm hành chính"], [436, "c", "truy cứu trách nhiệm pháp lí nhằm xử lí người vi phạm pháp luật"], [439, "c", "Căn cứ thực tế của việc truy cứu trách nhiệm pháp lí chính là"], [441, "g", "Cần chú ý các quy định về miễn trừ trách nhiệm pháp lí"]],
    [[442, "g", "Bảo đảm nguyên tắc pháp chế trong hoạt động truy cứu trách nhiệm"]],
  ],
  f: [
    [[425, "g", "định nhưng vì những lí do khác nhau dẫn đến bị mất khả năng"]],
    [[427, "g", "Bất cứ vi phạm pháp luật nào cũng có thể gây ra hoặc đe dọa gây ra"]],
    [[428, "g", "Lỗi cố ý gián tiếp có đặc trưng"], [428, "g", "Lỗi vô ý vì quá tự tin có đặc trưng"]],
  ],
},
];
if (typeof module !== 'undefined') module.exports = { REFS };
