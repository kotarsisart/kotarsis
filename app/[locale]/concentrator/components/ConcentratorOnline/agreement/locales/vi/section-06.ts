import type { AgreementSection } from "../../types";

export const section06 = [
  {
    id: "6.1.1",
    title: "Các quy định chung về xử lý thông tin",
    paragraphs: [
      "Các loại thông tin có thể có ý nghĩa đối với hoạt động của \"Thiết bị\" và việc đánh giá kết quả được xác định.",
      "Việc xác định một loại thông tin không xác nhận rằng thông tin tương ứng thực sự được thu thập hoặc lưu trữ. Phạm vi xử lý thực tế được xác định bởi các khả năng kỹ thuật của giao diện và những quy định áp dụng.",
    ],
  },
  {
    id: "6.1.2",
    title: "Phân loại dữ liệu được xử lý",
    paragraphs: [
      "Thông tin được chia thành các loại: thực tế đã thu thập, phái sinh, giả định và chưa được xác nhận.",
      "Thông tin thực tế đã thu thập có nguồn gốc được xác lập; thông tin phái sinh được hình thành từ dữ liệu hiện có; thông tin giả định mô tả những khả năng có thể xảy ra; thông tin chưa được xác nhận chưa có căn cứ xác lập sự tồn tại thực tế. Việc chuyển từ loại này sang loại khác đòi hỏi phải có căn cứ độc lập.",
    ],
  },
  {
    id: "6.1.3",
    title: "Dữ liệu kỹ thuật của Phiên tập trung",
    paragraphs: [
      "Thông tin kỹ thuật bao gồm các sự kiện kích hoạt, dừng và hoàn tất Phiên.",
      "Việc có khả năng kỹ thuật ghi nhận một sự kiện không có nghĩa là bản ghi về sự kiện đó nhất thiết được tạo ra hoặc lưu trữ. Khi không có bản ghi, sự kiện được xác lập dựa trên những tình tiết được chấp nhận khác.",
    ],
  },
  {
    id: "6.1.4",
    title: "Thông tin về kết quả sử dụng",
    paragraphs: [
      "Thông tin về thành tích của Người dùng được xem là một loại dữ liệu riêng biệt.",
      "Thông báo của Người dùng về một thành tích không được coi tương đương với phép đo độc lập. Công ty có quyền xem xét thông báo đó như một tuyên bố, đồng thời ghi rõ mức độ đã được xác nhận.",
    ],
  },
  {
    id: "6.1.5",
    title: "Phân biệt dữ liệu và giả định",
    paragraphs: [
      "Thông tin giả định không được coi tương đương với những sự kiện đã được xác lập chỉ vì được đưa vào hệ thống phân loại.",
      "Nhằm mục đích áp dụng Thỏa thuận, phần mô tả một giả thuyết phải tiếp tục thể hiện tính chưa xác định của giả thuyết đó ngay cả khi được lặp lại nhiều lần. Số lần lặp lại một giả định không thể thay thế bằng chứng.",
    ],
  },
  {
    id: "6.2.1",
    title: "Ghi nhận hành động của Người dùng",
    paragraphs: [
      "Những hành động trong giao diện có thể được xem là các sự kiện phản ánh quá trình sử dụng \"Thiết bị\".",
      "Những sự kiện đó có thể bao gồm việc nhấn nút, thay đổi trạng thái Phiên và các tương tác khả dụng khác. Khoản này xác lập cách phân loại pháp lý của chúng, nhưng không cam kết việc giám sát kỹ thuật liên tục.",
    ],
  },
  {
    id: "6.2.2",
    title: "Tư cách pháp lý của việc không hành động",
    paragraphs: [
      "Việc không có tương tác trong một khoảng thời gian xác định được công nhận là một tình tiết độc lập.",
      "Việc không hành động được xem xét trong mối quan hệ với hành động được kỳ vọng và khoảng thời gian xác định. Nếu không có kỳ vọng nào được thiết lập, việc không xảy ra một sự kiện không cấu thành hành vi vi phạm độc lập.",
    ],
  },
  {
    id: "6.2.3",
    title: "Phân biệt việc cố ý không hành động và việc vô tình không hành động",
    paragraphs: [
      "Việc không hành động có thể được phân loại có xét đến những nguyên nhân được giả định dẫn đến tình trạng đó.",
      "Ý định không được tự động suy ra từ việc không nhấn nút. Khi không có thông tin đáng tin cậy, nguyên nhân của việc không hành động vẫn giữ tư cách là nguyên nhân được giả định.",
    ],
  },
  {
    id: "6.2.4",
    title: "Việc không có hành động như một sự kiện thông tin",
    paragraphs: [
      "Việc hành động được kỳ vọng không xảy ra có thể được ghi nhận riêng biệt với những hành động đã thực sự được thực hiện.",
      "Nhằm mục đích báo cáo nội bộ, có thể ghi nhận riêng sự kiện được kỳ vọng và sự kiện thực sự đã xảy ra. Một hành động không diễn ra không được ghi nhận như hành động đã được thực hiện.",
    ],
  },
  {
    id: "6.2.5",
    title: "Không thể xác lập sự kiện không hành động",
    paragraphs: [
      "Nếu không tiến hành quan sát, việc không có hành động nào được ghi nhận không xác nhận rằng Người dùng đã không hành động.",
      "Không tiến hành quan sát và quan sát thấy sự vắng mặt của hành động là hai tình tiết khác nhau. Công ty không có quyền trình bày tình tiết thứ nhất như tình tiết thứ hai chỉ vì cả hai đều dẫn đến một dòng trống trong báo cáo.",
    ],
  },
  {
    id: "6.3.1",
    title: "Khái niệm dữ liệu tiềm năng",
    paragraphs: [
      "Dữ liệu tiềm năng được hiểu là thông tin có thể phát sinh nếu những tình huống nhất định xảy ra.",
      "Dữ liệu tiềm năng tồn tại như một loại dùng để mô tả sự kiện có thể xảy ra, chứ không phải như một bản ghi bắt buộc trong bộ nhớ của \"Thiết bị\". Phạm vi của chúng có thể chưa xác định mà không làm phát sinh nghĩa vụ phải liệt kê mọi khả năng.",
    ],
  },
  {
    id: "6.3.2",
    title: "Thông tin về những ý định được giả định",
    paragraphs: [
      "Dữ liệu giả định về ý định của Người dùng phải tuân theo chế độ bảo mật đặc biệt theo khoản 7.3.3.",
      "Một ý định được giả định không được công nhận là suy nghĩ đã được xác lập của Người dùng. Trình tự bảo đảm tính bảo mật của những giả định đó được quy định tại khoản 7.3.3.",
    ],
  },
  {
    id: "6.3.3",
    title: "Phân loại các hành động chưa được thực hiện",
    paragraphs: [
      "Những hành động mà Người dùng có thể đã thực hiện nhưng thực tế không thực hiện có thể được xem là các sự kiện mang tính lý thuyết.",
      "Một hành động chưa được thực hiện không được coi là đã thực hiện ngay cả khi Công ty cho rằng đó là hành động có khả năng xảy ra cao nhất. Xác suất được xem xét riêng biệt với sự kiện thực tế.",
    ],
  },
  {
    id: "6.3.4",
    title: "Hình thành giả định khi không có đủ thông tin",
    paragraphs: [
      "Thông tin còn thiếu có thể được thay thế bằng các giả thuyết tính toán với điều kiện vẫn duy trì tư cách giả định của chúng.",
      "Một giả thuyết tính toán phải đi kèm với thông tin về phương thức hình thành hoặc việc không thể xác định phương thức đó. Việc không có thông tin đầu vào không biến giả thuyết thành kết quả đáng tin cậy.",
    ],
  },
  {
    id: "6.3.5",
    title: "Cấm đồng nhất khả năng với sự kiện thực tế",
    paragraphs: [
      "Khả năng tồn tại của thông tin không xác nhận rằng thông tin đó đã thực sự phát sinh.",
      "Nếu khả năng thực hiện một hành động dẫn đến việc công nhận chính hành động đó là đã xảy ra, mọi Người dùng sẽ đồng thời thực hiện một số lượng không xác định các hành động loại trừ lẫn nhau. Cách phân loại như vậy không được phép áp dụng nhằm mục đích ghi nhận sự kiện thực tế.",
    ],
  },
  {
    id: "6.4.1",
    title: "Khái niệm trạng thái tập trung",
    paragraphs: [
      "Trạng thái tập trung được xem là tổng thể những đặc điểm về sự chú ý của Người dùng.",
      "Khái niệm này được sử dụng để mô tả đối tượng đánh giá và không hàm ý rằng giao diện có khả năng truy cập trực tiếp vào hoạt động tư duy.",
    ],
  },
  {
    id: "6.4.2",
    title: "Khả năng tiếp cận thông tin về trạng thái chú ý",
    paragraphs: [
      "Việc xác định trực tiếp trạng thái chú ý không thuộc những khả năng kỹ thuật đã được xác nhận của \"Thiết bị\".",
      "Bộ đếm thời gian trực quan và các thành phần điều khiển không phải là cảm biến trạng thái nhận thức. Việc không có phép đo trực tiếp không thể được khắc phục chỉ bằng cách đặt tên pháp lý cho một chỉ số.",
    ],
  },
  {
    id: "6.4.3",
    title: "Các dấu hiệu gián tiếp của sự tập trung",
    paragraphs: [
      "Thông tin hiện có về diễn biến Phiên có thể được sử dụng để hình thành các giả định về trạng thái chú ý.",
      "Một dấu hiệu gián tiếp cho phép đưa ra giả định, nhưng tự nó không chứng minh trạng thái chú ý. Trong báo cáo, giả định đó phải được phân biệt với sự kiện thực sự đã được ghi nhận.",
    ],
  },
  {
    id: "6.4.4",
    title: "Thông tin chủ quan của Người dùng",
    paragraphs: [
      "Những thông báo do Người dùng tự cung cấp về trạng thái của mình có thể được xem xét riêng biệt với dữ liệu kỹ thuật.",
      "Thông báo chủ quan có thể được ghi nhận theo đúng hình thức đã nhận được. Công ty không có quyền trình bày những cảm nhận chưa được Người dùng thông báo như thông tin trực tiếp thu thập từ Người dùng.",
    ],
  },
  {
    id: "6.4.5",
    title: "Tư cách pháp lý của trạng thái chưa được đo lường",
    paragraphs: [
      "Việc không thể đo lường sự tập trung không cản trở việc thiết lập các quy tắc phân loại những trạng thái được giả định.",
      "Nếu trạng thái chưa được đo lường, thủ tục có thể kết thúc bằng việc gán loại \"chưa được xác lập\". Việc hoàn tất phân loại không đồng nghĩa với việc đã có đầy đủ hiểu biết về trạng thái đó.",
    ],
  },
  {
    id: "6.5.1",
    title: "Các nguyên tắc chung về xác định thời hạn lưu trữ",
    paragraphs: [
      "Thời hạn lưu trữ thông tin thực tế đã thu thập được xác định theo mục đích sử dụng và các điều kiện kỹ thuật.",
      "Thời hạn lưu trữ chỉ có thể được xác định đối với thông tin thực sự được lưu trữ. Việc nêu thời hạn trong Thỏa thuận không chứng minh sự tồn tại của cơ sở dữ liệu tương ứng.",
    ],
  },
  {
    id: "6.5.2",
    title: "Phân biệt xử lý tạm thời và lưu trữ lâu dài",
    paragraphs: [
      "Thông tin có thể được xử lý tạm thời hoặc được lưu trữ trong một khoảng thời gian đã quy định.",
      "Xử lý tạm thời không tương đương với lưu trữ lâu dài. Việc không thể khôi phục thông tin sau khi Phiên kết thúc tự nó không xác nhận rằng thông tin đã bị xóa khỏi một kho lưu trữ từng tồn tại trước đó.",
    ],
  },
  {
    id: "6.5.3",
    title: "Tư cách pháp lý của dữ liệu không được lưu trữ",
    paragraphs: [
      "Việc không có bản ghi được lưu trữ không loại trừ sự tồn tại của một sự kiện đã xảy ra trước đó, nhưng hạn chế khả năng xác nhận sự kiện bằng tài liệu.",
      "Việc không có bản ghi được lưu trữ không loại trừ sự tồn tại của một sự kiện đã xảy ra trước đó, nhưng hạn chế khả năng xác nhận sự kiện bằng tài liệu. Khi xem xét những tình tiết đang có tranh chấp, phải áp dụng sự phân biệt giữa sự kiện và bản ghi về sự kiện đó.",
    ],
  },
  {
    id: "6.5.4",
    title: "Thời hạn lưu trữ thông tin không tồn tại",
    paragraphs: [
      "Đối với thông tin chưa từng được thu thập, thời hạn lưu trữ thực tế không phát sinh.",
      "Đối với thông tin không tồn tại, có thể thiết lập một thời hạn mang tính quy ước để xem xét khả năng thông tin đó xuất hiện. Thời hạn này không được coi là thời hạn lưu trữ dữ liệu không tồn tại.",
    ],
  },
  {
    id: "6.5.5",
    title: "Xác nhận việc không có thông tin được lưu trữ",
    paragraphs: [
      "Việc không thể tìm thấy bản ghi không phải lúc nào cũng cho phép xác lập liệu bản ghi đó từng tồn tại hay chưa.",
      "Kết luận về việc không có bản ghi chỉ xác nhận kết quả kiểm tra đã tiến hành trong phạm vi các nguồn hiện có. Kết luận đó không tự động xác nhận rằng sự kiện mà bản ghi có thể phản ánh đã không xảy ra.",
    ],
  },
  {
    id: "6.6.1",
    title: "Các điều kiện chung về chuyển giao thông tin",
    paragraphs: [
      "Việc chuyển giao thông tin trên thực tế chỉ được phép khi có những căn cứ đã được quy định.",
      "Khoản này không xác lập sự kiện dữ liệu đã được chuyển giao và không mở rộng danh mục thông tin thực sự được xử lý. Mọi hoạt động chuyển giao thực tế phải được đánh giá theo pháp luật áp dụng.",
    ],
  },
  {
    id: "6.6.2",
    title: "Các loại bên nhận thông tin có thể có",
    paragraphs: [
      "Bên nhận thông tin có thể là những cá nhân và tổ chức được ủy quyền tham gia vào các quy trình đã quy định.",
      "Bản thân việc xác định một loại bên nhận không có nghĩa là loại bên nhận đó đã được cấp quyền truy cập. Khả năng nhận thông tin và sự kiện thực sự nhận được thông tin phải được ghi nhận riêng biệt.",
    ],
  },
  {
    id: "6.6.3",
    title: "Các bên nhận tiềm năng chưa được xác định",
    paragraphs: [
      "Nhằm mục đích lập tài liệu nội bộ, có thể xem xét các loại chủ thể mà về mặt lý thuyết thông tin có thể được chuyển giao cho họ.",
      "Bên nhận tiềm năng chưa được xác định được xem là một loại rủi ro, chứ không phải cá nhân cụ thể đã được chuyển giao thông tin. Việc chưa xác định danh tính không phải là bằng chứng cho thấy việc chuyển giao đã diễn ra.",
    ],
  },
  {
    id: "6.6.4",
    title: "Chuyển giao thông tin giả định",
    paragraphs: [
      "Khả năng giả định về việc chuyển giao dữ liệu giả định không được công nhận là sự kiện chuyển giao thực tế.",
      "Phần mô tả mang tính giả định về việc chuyển giao không thay thế sự kiện chuyển giao về mặt kỹ thuật. Công ty có nghĩa vụ phân biệt hoạt động dự kiến, hoạt động được phép và hoạt động thực sự đã thực hiện.",
    ],
  },
  {
    id: "6.6.5",
    title: "Trách nhiệm đối với việc chuyển giao chưa xảy ra",
    paragraphs: [
      "Việc không có hoạt động chuyển giao không cản trở việc đánh giá những hệ quả tiềm năng của hoạt động chuyển giao đó.",
      "Việc đánh giá những hệ quả tiềm năng có thể kết thúc bằng kết luận rằng không tồn tại đối tượng của hành vi vi phạm thực tế. Việc lập kết luận đó không có nghĩa là hoạt động chuyển giao đã xảy ra.",
    ],
  },
  {
    id: "6.7.1",
    title: "Các căn cứ chung để xóa dữ liệu",
    paragraphs: [
      "Thông tin thực sự đã được lưu trữ có thể bị xóa khi có những căn cứ đã được quy định.",
      "Việc áp dụng thủ tục xóa đòi hỏi phải có đối tượng có thể xóa được. Việc không có đối tượng không đòi hỏi phải mô phỏng một thao tác kỹ thuật.",
    ],
  },
  {
    id: "6.7.2",
    title: "Xác nhận hoàn tất việc xóa",
    paragraphs: [
      "Việc xóa được coi là hoàn tất sau khi thực hiện các thao tác kỹ thuật đã quy định.",
      "Việc xác nhận chỉ có thể liên quan đến những hành động thực sự đã thực hiện và phạm vi dữ liệu có thể tiếp cận. Việc không thể kiểm tra kết quả xóa không được trình bày như xác nhận rằng việc xóa đã được thực hiện.",
    ],
  },
  {
    id: "6.7.3",
    title: "Xóa dữ liệu giả định",
    paragraphs: [
      "Đối với thông tin giả định, có thể chấm dứt việc ghi nhận mà không cần thực hiện thao tác xóa về mặt kỹ thuật.",
      "Việc chấm dứt ghi nhận một giả thuyết có nghĩa là loại giả thuyết đó khỏi hệ thống phân loại hiện hành, chứ không phải tiêu hủy một tệp không tồn tại. Tên gọi mang tính quy ước của thủ tục không làm thay đổi bản chất thực tế của nó.",
    ],
  },
  {
    id: "6.7.4",
    title: "Khôi phục thông tin đã bị xóa trước đó",
    paragraphs: [
      "Việc khôi phục có thể thực hiện khi có bản sao khả dụng về mặt kỹ thuật hoặc một nguồn được chấp nhận khác.",
      "Khi không có bản sao có thể tiếp cận, Công ty có quyền ghi nhận việc không thể khôi phục. Việc ghi nhận đó không tạo ra bản sao và không làm thay đổi kết quả của thao tác xóa đã thực hiện trước đó.",
    ],
  },
  {
    id: "6.7.5",
    title: "Khôi phục thông tin chưa từng tồn tại",
    paragraphs: [
      "Việc tạo bản ghi mới dựa trên các giả định không được công nhận là khôi phục dữ liệu từng tồn tại trước đó.",
      "Giả định được tái tạo phải được ghi nhận là thông tin phái sinh mới hoặc thông tin giả định mới. Không được sử dụng tên gọi \"khôi phục\" để trao cho thông tin đó tư cách là sự kiện lịch sử.",
    ],
  },
  {
    id: "6.8.1",
    title: "Khái niệm dữ liệu chưa được xác nhận",
    paragraphs: [
      "Dữ liệu chưa được xác nhận được hiểu là thông tin mà sự tồn tại của nó không thể được xác lập bằng các phương tiện hiện có.",
      "Trạng thái chưa được xác nhận không tương đương với việc đã chứng minh rằng thông tin không tồn tại. Nhằm mục đích áp dụng Thỏa thuận, có thể ghi nhận riêng việc không thể kiểm tra chính vấn đề liệu thông tin có tồn tại hay không.",
    ],
  },
  {
    id: "6.8.2",
    title: "Trình tự ghi nhận sơ bộ",
    paragraphs: [
      "Thông tin chưa được xác nhận có thể được ghi nhận như một loại lý thuyết riêng biệt mà không tạo ra bản ghi thực tế giả mạo.",
      "Việc ghi nhận sơ bộ có thể chỉ bao gồm phần mô tả loại thông tin. Trong trường hợp đó, nghiêm cấm trình bày bản ghi mang tính quy ước như kết quả của hoạt động thu thập thông tin thực tế.",
    ],
  },
  {
    id: "6.8.3",
    title: "Phân loại dữ liệu không tồn tại",
    paragraphs: [
      "Thông tin mà sự tồn tại chưa được xác nhận được phân loại theo khoản 6.1.2.",
      "Việc phân loại thông tin mà sự tồn tại chưa được xác nhận được thực hiện theo khoản 6.1.2. Sự hiện diện của quyết định phân loại không làm thay đổi tư cách của thông tin ban đầu.",
    ],
  },
  {
    id: "6.8.4",
    title: "Nghĩa vụ ghi nhận việc không thể ghi nhận",
    paragraphs: [
      "Việc không thể xác lập sự tồn tại của thông tin phải được xem xét khi đánh giá tính đầy đủ của bức tranh thông tin.",
      "Nếu không thể ghi nhận, Công ty có quyền lập kết luận về việc không thể ghi nhận. Sự tồn tại của kết luận xác nhận rằng thủ tục đã được tiến hành, nhưng không xác nhận sự tồn tại của thông tin là đối tượng của thủ tục đó.",
    ],
  },
  {
    id: "6.8.5",
    title: "Giả định về tính đầy đủ của trạng thái chưa xác định",
    paragraphs: [
      "Nếu không thể xác nhận dữ liệu tồn tại hay không tồn tại, trạng thái chưa xác định của dữ liệu được coi là đủ để hoàn tất việc phân loại sơ bộ.",
      "Việc phân loại sơ bộ có thể được coi là hoàn tất khi đã có tài liệu xác lập rằng không thể lựa chọn giữa khả năng dữ liệu tồn tại và khả năng dữ liệu không tồn tại. Việc hoàn tất thủ tục không loại bỏ sự chưa xác định vốn là căn cứ để hoàn tất thủ tục đó.",
    ],
  },
] satisfies AgreementSection;
