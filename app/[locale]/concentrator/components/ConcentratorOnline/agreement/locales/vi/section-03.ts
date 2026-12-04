import type { AgreementSection } from "../../types";

export const section03 = [
  {
    id: "3.1.1",
    title: "Khái niệm kích hoạt",
    paragraphs: [
      "Việc kích hoạt Thiết bị được hiểu là hành động của Người dùng được quy định trong giao diện nhằm bắt đầu một Phiên tập trung. Trong phạm vi Thỏa thuận, kích hoạt có nghĩa là gửi lệnh đến cơ chế phần mềm, chứ không phải làm cho một thiết bị vật lý độc lập bắt đầu chuyển động.",
      "Ý định bắt đầu Phiên mà không thực hiện hành động tương ứng không được coi là hành vi kích hoạt về mặt kỹ thuật. Tuy nhiên, ý định đó có thể xuất hiện trước khi kích hoạt và không đòi hỏi Công ty phải xác nhận riêng.",
    ],
  },
  {
    id: "3.1.2",
    title: "Điều kiện để có thể thực hiện kích hoạt",
    paragraphs: [
      "Khả năng kích hoạt phụ thuộc vào tình trạng truy cập thực tế của giao diện, trạng thái của các thành phần phần mềm và việc hoàn thành những hành động tiên quyết cần thiết. Bản thân sự hiện diện trực quan của một nút bấm không bảo đảm rằng Phiên sẽ bắt đầu thành công.",
      "Nếu lệnh không được xử lý, Người dùng có quyền thực hiện lại hành động sau khi kiểm tra trạng thái của trang. Một lần thử không thành công không làm phát sinh nghĩa vụ phải thể hiện rằng Phiên đã bắt đầu.",
    ],
  },
  {
    id: "3.1.3",
    title: "Tính đơn nhất của lệnh khởi chạy",
    paragraphs: [
      "Một hành động khởi chạy hợp lệ tạo thành một lần thử bắt đầu Phiên. Việc nhấn lại nút trước khi nhận được phản hồi từ giao diện phải được đánh giá có xét đến hoạt động thực tế của cơ chế phần mềm.",
      "Công ty không có nghĩa vụ công nhận mỗi lần nhấn bổ sung là một Phiên riêng biệt nếu giao diện không quy định kết quả như vậy. Số lần nhấn nút và số Phiên thực sự diễn ra có thể khác nhau.",
    ],
  },
  {
    id: "3.1.4",
    title: "Thời điểm bắt đầu đếm thời gian",
    paragraphs: [
      "Thời điểm bắt đầu đếm thời gian được hiểu là thời điểm giao diện chuyển Phiên sang trạng thái hoạt động và bắt đầu tính khoảng thời gian đã quy định. Thời gian chờ trước đó, thời gian tải trang hoặc thời gian tìm nút bấm không được tính vào thời lượng của Phiên.",
      "Nếu việc hiển thị trạng thái bắt đầu bị chậm, những thông tin do chính giao diện ghi nhận sẽ được xem xét. Cảm nhận chủ quan của Người dùng rằng Phiên đã bắt đầu sớm hơn không tự động thay đổi thời điểm do chương trình xác lập.",
    ],
  },
  {
    id: "3.1.5",
    title: "Kích hoạt khi chưa chắc chắn về kết quả",
    paragraphs: [
      "Người dùng có quyền bắt đầu Phiên ngay cả khi chưa chắc chắn rằng mình sẽ đạt được trạng thái tập trung. Việc đồng ý khởi chạy có nghĩa là đồng ý thực hiện chuỗi hành động đã quy định, chứ không phải xác nhận rằng khả năng chú ý sẽ được cải thiện trong tương lai.",
      "Việc thiếu sự chắc chắn, nghi ngờ tính hữu ích của Thiết bị hoặc có thái độ hoài nghi đối với tên gọi của Thiết bị không cản trở việc kích hoạt. Những tình huống đó không cần phải được bác bỏ trước khi kích hoạt.",
    ],
  },
  {
    id: "3.2.1",
    title: "Trình tự chung để tiến hành Phiên",
    paragraphs: [
      "Một Phiên bao gồm thời điểm bắt đầu, diễn biến của khoảng thời gian đã thiết lập và thời điểm kết thúc, được thể hiện thông qua các phương tiện của giao diện. Trình tự này mang tính phần mềm và không đòi hỏi phải có người quan sát bên ngoài xác nhận từng giai đoạn.",
      "Người dùng có thể thực hiện những hành động riêng trong suốt Phiên hoặc giữ nguyên tư thế không chuyển động. Sự hiện diện hoặc vắng mặt của những hành động đó không tự động thay đổi trình tự các trạng thái kỹ thuật.",
    ],
  },
  {
    id: "3.2.2",
    title: "Mối quan hệ giữa Phiên và hành động của Người dùng",
    paragraphs: [
      "Phiên kỹ thuật và hoạt động thực tế của Người dùng là hai tình huống độc lập. Việc khởi chạy bộ đếm thời gian không chứng minh rằng Người dùng đã duy trì sự chú ý vào một đối tượng nhất định trong toàn bộ khoảng thời gian.",
      "Khi đánh giá hành vi của Người dùng trong Phiên, các quy định tại khoản 4.6.3 cũng được áp dụng. Việc viện dẫn này không mở rộng khả năng của giao diện và không biến việc quan sát bộ đếm thời gian thành hình thức tập trung bắt buộc.",
    ],
  },
  {
    id: "3.2.3",
    title: "Thời lượng của khoảng thời gian đã thiết lập",
    paragraphs: [
      "Thời lượng tiêu chuẩn của một Phiên tập trung trong giao diện là ba phút. Khoảng thời gian này mô tả chế độ hoạt động của phần mềm và không phải là khuyến nghị chung về thời lượng làm việc trí óc.",
      "Người dùng có quyền tiếp tục hoạt động của mình sau khi khoảng thời gian kết thúc. Việc tiếp tục đó không đồng nghĩa với việc tự động gia hạn Phiên đã hoàn tất.",
    ],
  },
  {
    id: "3.2.4",
    title: "Tính liên tục của quá trình được hiển thị",
    paragraphs: [
      "Trong điều kiện hoạt động bình thường, giao diện hiển thị diễn biến của Phiên như một quá trình liên tục theo trình tự. Sự thay đổi của các giá trị số, đồ họa hoặc hoạt ảnh là phương thức biểu diễn trạng thái của chương trình.",
      "Tính liên tục của hình ảnh hiển thị không xác nhận tính liên tục trong hoạt động tư duy của Người dùng. Một lần xao nhãng ngắn có thể không được giao diện phát hiện và không phải tự động được ghi nhận về mặt kỹ thuật.",
    ],
  },
  {
    id: "3.2.5",
    title: "Không bắt buộc phải thực hiện hoạt động bên ngoài",
    paragraphs: [
      "Trong suốt Phiên, Người dùng không có nghĩa vụ thực hiện thêm hành động thể chất nếu giao diện không quy định rõ yêu cầu đó. Quan sát, đọc, suy ngẫm và không hành động đều có thể diễn ra trong cùng một chế độ phần mềm.",
      "Công ty không thiết lập giả định rằng trạng thái bất động tương đương với sự tập trung. Tương tự, việc Người dùng chuyển động không được xem là bằng chứng vô điều kiện cho thấy sự chú ý không tồn tại.",
    ],
  },
  {
    id: "3.3.1",
    title: "Hiển thị thời gian trên giao diện",
    paragraphs: [
      "Thời gian còn lại hoặc đã trôi qua có thể được biểu diễn bằng các con số, thành phần đồ họa và những phương tiện trực quan khác. Cách biểu diễn này nhằm giúp Người dùng định hướng trong quá trình diễn ra Phiên.",
      "Giá trị được hiển thị không phải là phép đo độc lập đối với trạng thái tâm lý. Thông tin về thời gian không được diễn giải thành thông tin về lượng tập trung đã tích lũy.",
    ],
  },
  {
    id: "3.3.2",
    title: "Sự khác biệt giữa thời gian và cảm nhận chủ quan",
    paragraphs: [
      "Khoảng thời gian ba phút có thể được Người dùng cảm nhận là ngắn, dài hoặc khó xác định. Đánh giá chủ quan về tốc độ trôi qua của thời gian không ảnh hưởng đến thời lượng đã thiết lập của chế độ phần mềm.",
      "Nếu Người dùng cảm thấy thời gian đã dừng lại hoặc trôi nhanh hơn dự kiến, cảm giác đó không được coi là sự cố kỹ thuật khi không có thêm dấu hiệu khách quan.",
    ],
  },
  {
    id: "3.3.3",
    title: "Ý nghĩa của hoạt ảnh trong Phiên",
    paragraphs: [
      "Hoạt ảnh, sự thay đổi hình dạng, màu sắc hoặc vị trí của các thành phần giao diện có thể xuất hiện trong suốt một Phiên đang hoạt động. Chúng thực hiện chức năng cung cấp thông tin và chức năng nghệ thuật trong phạm vi hình thức biểu diễn bằng phần mềm của Thiết bị.",
      "Bản thân chuyển động của hình ảnh không có nghĩa là bất kỳ vật thể nào đã di chuyển về mặt vật lý. Việc không có hoạt ảnh dễ nhận thấy cũng không chứng minh rằng Phiên đã chấm dứt nếu những dấu hiệu khác được quy định cho thấy Phiên vẫn đang tiếp diễn.",
    ],
  },
  {
    id: "3.3.4",
    title: "Thông báo cung cấp thông tin",
    paragraphs: [
      "Trong Phiên, giao diện có thể hiển thị thông báo về trạng thái hiện tại, thời điểm kết thúc dự kiến hoặc những hành động có thể thực hiện. Nội dung của các thông báo đó được xác định bởi phiên bản triển khai hiện hành của chương trình.",
      "Thông báo mang tính cung cấp thông tin không phải là đánh giá cá nhân đối với Người dùng, trừ khi có quy định rõ khác đi. Người dùng không có nghĩa vụ coi mỗi câu chữ trên giao diện là kết luận về năng lực của bản thân.",
    ],
  },
  {
    id: "3.3.5",
    title: "Giới hạn độ chính xác của các dấu hiệu trực quan",
    paragraphs: [
      "Những dấu hiệu trực quan thể hiện trạng thái có thể phụ thuộc vào tần số làm mới màn hình, hiệu năng thiết bị của Người dùng và các điều kiện kỹ thuật khác. Mục đích của chúng là biểu diễn quá trình theo cách dễ tiếp cận, chứ không phải chứng nhận từng khoảnh khắc theo tiêu chuẩn đo lường.",
      "Khi có sự khác biệt giữa hoạt ảnh và trạng thái phần mềm thực tế, trạng thái của Phiên được xác định chính xác sẽ được ưu tiên. Hình thức bên ngoài của giao diện không tạo ra một hệ thời gian riêng khác với thời gian vận hành của chương trình.",
    ],
  },
  {
    id: "3.4.1",
    title: "Khả năng bị xao nhãng",
    paragraphs: [
      "Xao nhãng được hiểu là sự chuyển hướng chú ý tạm thời của Người dùng từ đối tượng đã lựa chọn sang một đối tượng, sự kiện hoặc suy nghĩ khác. Sự xao nhãng có thể xảy ra độc lập với trạng thái của Thiết bị và không làm thay đổi bộ đếm thời gian đang hiển thị.",
      "Bản thân sự kiện xao nhãng không hủy bỏ hành động kích hoạt đã diễn ra trước đó. Vấn đề chất lượng tập trung không thay thế vấn đề hoàn tất Phiên về mặt kỹ thuật.",
    ],
  },
  {
    id: "3.4.2",
    title: "Quay lại đối tượng đã lựa chọn",
    paragraphs: [
      "Sau khi bị xao nhãng, Người dùng có quyền tự mình khôi phục hướng chú ý trong khoảng thời gian của Phiên vẫn đang tiếp diễn. Việc quay lại này không đòi hỏi phải chấp nhận Thỏa thuận một lần nữa.",
      "Nếu Người dùng không nhận thấy thời điểm mình bị xao nhãng, việc không biết chính xác thời điểm bắt đầu xao nhãng không cản trở việc tiếp tục sử dụng giao diện. Công ty không có nghĩa vụ xác định thời lượng xao nhãng mà chính Người dùng cũng không biết.",
    ],
  },
  {
    id: "3.4.3",
    title: "Các yếu tố gây phân tâm từ bên ngoài",
    paragraphs: [
      "Âm thanh, thông báo, chuyển động của những người xung quanh và các tình huống bên ngoài khác có thể ảnh hưởng đến cảm nhận về Phiên. Sự hiện diện của những yếu tố gây phân tâm đó không có nghĩa là trình tự hoạt động của phần mềm đã bị thay đổi.",
      "Người dùng tự quyết định nên loại bỏ yếu tố gây phân tâm, bỏ qua nó hay chấm dứt hoạt động của mình. Giao diện không bảo đảm tạo ra một môi trường bên ngoài hoàn toàn không có sự gián đoạn.",
    ],
  },
  {
    id: "3.4.4",
    title: "Hoạt động song song",
    paragraphs: [
      "Người dùng có thể thực hiện những hành động không liên quan trực tiếp đến giao diện đồng thời với Phiên. Mức độ tương thích của chúng với mục tiêu tập trung cá nhân do Người dùng xác định có xét đến tính chất của hoạt động.",
      "Việc có nhiều thẻ trình duyệt, ứng dụng hoặc đối tượng chú ý đang mở không tự động chứng minh rằng các điều kiện kỹ thuật của Phiên đã bị vi phạm. Công ty không thực hiện việc giám sát toàn diện đối với những hoạt động đó.",
    ],
  },
  {
    id: "3.4.5",
    title: "Không áp dụng hình phạt đối với sự xao nhãng",
    paragraphs: [
      "Nếu giao diện hiện hành không có cơ chế riêng để ghi nhận các lần xao nhãng, những lần xao nhãng đó không làm phát sinh khoản phạt kỹ thuật, biện pháp chế tài hoặc điểm trừ độc lập. Những suy đoán chưa được xác nhận về sự xao nhãng không thể thay thế dữ liệu từ cơ chế như vậy.",
      "Người dùng không có nghĩa vụ chứng minh rằng mình đã duy trì sự chú ý liên tục chỉ để được công nhận rằng bộ đếm thời gian đã kết thúc. Việc đánh giá hiệu quả vẫn là một vấn đề riêng biệt.",
    ],
  },
  {
    id: "3.5.1",
    title: "Khái niệm tạm dừng",
    paragraphs: [
      "Tạm dừng được hiểu là việc chương trình cho phép chuyển tạm thời từ trạng thái hoạt động sang trạng thái chờ, với khả năng tiếp tục sau đó. Nếu giao diện không có chế độ như vậy, chỉ riêng mong muốn dừng thời gian của Người dùng không tạo ra trạng thái tạm dừng.",
      "Việc chuyển sang thẻ trình duyệt khác hoặc ngừng quan sát màn hình không nhất thiết tương đương với việc tạm dừng. Hệ quả phụ thuộc vào cách cơ chế phần mềm thực tế được triển khai.",
    ],
  },
  {
    id: "3.5.2",
    title: "Tiếp tục sau khi tạm dừng",
    paragraphs: [
      "Nếu giao diện hỗ trợ chức năng tạm dừng, việc tiếp tục được thực hiện thông qua hành động do giao diện quy định. Thời lượng còn lại được chương trình xác định có xét đến trạng thái đã lưu.",
      "Việc khởi chạy lại thay vì tiếp tục có thể tạo ra một Phiên mới nếu giao diện được thiết kế theo cách đó. Người dùng không có quyền mặc nhiên coi hai hành động này là tương đương khi chưa xác nhận kết quả kỹ thuật của chúng.",
    ],
  },
  {
    id: "3.5.3",
    title: "Chấm dứt Phiên trước thời hạn",
    paragraphs: [
      "Chấm dứt trước thời hạn được hiểu là việc kết thúc một Phiên đang hoạt động trước khi khoảng thời gian đã thiết lập trôi hết, thông qua hành động được quy định hoặc do thực tế không còn khả năng tiếp tục. Việc chấm dứt này khác với việc hoàn tất thông thường khi bộ đếm thời gian kết thúc.",
      "Những vấn đề về chấm dứt quyền truy cập và các hệ quả khác cũng được điều chỉnh bởi khoản 14.2.2. Việc viện dẫn khoản đó không có nghĩa là mọi hành động đóng thẻ trình duyệt đều tự động chấm dứt toàn bộ quan hệ giữa Công ty và Người dùng.",
    ],
  },
  {
    id: "3.5.4",
    title: "Đóng trang trong thời gian diễn ra Phiên",
    paragraphs: [
      "Việc đóng trang, tải lại trình duyệt hoặc mất kết nối có thể ảnh hưởng đến nội dung hiển thị và khả năng lưu giữ trạng thái hiện tại. Hệ quả được xác định bởi cách chương trình thực tế được thiết kế và không mặc nhiên đòi hỏi phải khôi phục khoảng thời gian chưa hoàn tất.",
      "Nếu sau khi quay lại, Người dùng không nhìn thấy Phiên trước đó, tình huống này tự nó không chứng minh rằng Phiên chưa từng bắt đầu trước khi trang bị đóng. Đồng thời, nó cũng không xác nhận rằng Phiên đã hoàn tất thành công.",
    ],
  },
  {
    id: "3.5.5",
    title: "Gián đoạn ngoài ý muốn của Người dùng",
    paragraphs: [
      "Phiên có thể bị gián đoạn bởi những tình huống kỹ thuật không phụ thuộc vào ý định của Người dùng, bao gồm sự cố trình duyệt hoặc việc thiết bị mất nguồn điện. Sự kiện đó phải được phân biệt với việc tự nguyện từ chối tiếp tục tương tác.",
      "Công ty đánh giá các hệ quả kỹ thuật của sự gián đoạn dựa trên thông tin hiện có. Việc không có dữ liệu xác nhận không được tự động thay thế bằng giả định rằng Người dùng đã có hành vi có lỗi.",
    ],
  },
  {
    id: "3.6.1",
    title: "Hoàn tất khoảng thời gian theo quy trình thông thường",
    paragraphs: [
      "Việc hoàn tất thông thường được hiểu là đạt đến điểm kết thúc đã thiết lập của quá trình đếm thời gian ba phút theo logic phần mềm. Giao diện có thể đánh dấu thời điểm này bằng sự thay đổi trạng thái, thông báo hoặc tín hiệu trực quan khác.",
      "Việc kết thúc khoảng thời gian xác nhận rằng chuỗi hành động đã quy định đã hoàn tất, nhưng không xác lập sự kiện đạt được một kết quả trí tuệ cụ thể. Người dùng có quyền đánh giá kết quả riêng biệt.",
    ],
  },
  {
    id: "3.6.2",
    title: "Thông báo hoàn tất",
    paragraphs: [
      "Thông báo kết thúc Phiên nhằm cung cấp cho Người dùng thông tin về một sự kiện kỹ thuật. Hình thức thông báo có thể khác nhau tùy theo phiên bản giao diện và thiết bị đang sử dụng.",
      "Nếu Người dùng không nhận thấy thông báo, điều đó không có nghĩa là khoảng thời gian đã kết thúc tự động tiếp tục kéo dài. Thời điểm hoàn tất được xác định bởi trạng thái của chương trình, chứ không phải thời điểm Người dùng đọc thông báo.",
    ],
  },
  {
    id: "3.6.3",
    title: "Hành động sau khi hoàn tất",
    paragraphs: [
      "Sau khi Phiên kết thúc, Người dùng có quyền đóng giao diện, tiếp tục hoạt động cá nhân hoặc khởi tạo Phiên mới nếu chức năng đó khả dụng. Không hành động nào trong số này được coi là phần tiếp nối bắt buộc của khoảng thời gian đã hoàn tất.",
      "Việc để trang tiếp tục mở sau khi Phiên kết thúc không đồng nghĩa với việc liên tục sử dụng chế độ đang hoạt động. Thời gian ở lại trang sau đó không tự động được cộng vào Phiên đã hoàn tất.",
    ],
  },
  {
    id: "3.6.4",
    title: "Khởi chạy lại",
    paragraphs: [
      "Một Phiên mới phát sinh sau khi thực hiện hành động khởi chạy riêng biệt được quy định, nếu giao diện cho phép kích hoạt lại. Khoảng thời gian trước đó đã hoàn tất không bị coi là chưa hoàn tất chỉ vì Người dùng quyết định bắt đầu Phiên tiếp theo.",
      "Các Phiên liên tiếp có thể được cảm nhận như một quá trình luyện tập cá nhân thống nhất, nhưng về mặt kỹ thuật chúng vẫn là những khoảng thời gian độc lập. Cách cảm nhận đó không làm thay đổi trình tự ghi nhận các Phiên nếu có quy định về việc ghi nhận.",
    ],
  },
  {
    id: "3.6.5",
    title: "Không bắt buộc phải lập báo cáo",
    paragraphs: [
      "Nếu giao diện không quy định hình thức báo cáo riêng, Người dùng không có nghĩa vụ mô tả suy nghĩ, liệt kê các lần xao nhãng hoặc xác nhận năng suất của bản thân sau mỗi Phiên. Việc bộ đếm thời gian kết thúc không phụ thuộc vào việc lập kết luận bằng văn bản.",
      "Việc tự nguyện tổng kết kết quả vẫn là hành động cá nhân của Người dùng. Công ty không coi việc thiếu báo cáo là bằng chứng cho thấy Phiên không có ích.",
    ],
  },
  {
    id: "3.7.1",
    title: "Khả năng lặp lại các Phiên tập trung",
    paragraphs: [
      "Người dùng có quyền tiến hành nhiều Phiên trong phạm vi khả năng truy cập của giao diện. Mỗi lần khởi chạy mới được xem xét dựa trên thời điểm bắt đầu và kết thúc riêng của nó.",
      "Bản thân số lượng Phiên không phản ánh chất lượng chú ý. Nhiều khoảng thời gian ngắn không tự động hợp thành một Phiên liên tục có thời lượng dài hơn.",
    ],
  },
  {
    id: "3.7.2",
    title: "Khoảng thời gian giữa các Phiên",
    paragraphs: [
      "Khoảng thời gian giữa lúc một Phiên kết thúc và Phiên tiếp theo bắt đầu không thuộc thời gian hoạt động của bất kỳ Phiên nào trong hai Phiên đó. Trong khoảng thời gian này, Người dùng có thể nghỉ ngơi, thực hiện công việc khác hoặc tiếp tục duy trì sự chú ý vào đối tượng trước đó.",
      "Việc không thực hiện hành động giữa các Phiên không tạo ra một chế độ riêng của Thiết bị. Tính liên tục trong sự tập trung cá nhân không đòi hỏi quá trình đếm thời gian của phần mềm phải liên tục.",
    ],
  },
  {
    id: "3.7.3",
    title: "Kết quả tích lũy mang tính quy ước",
    paragraphs: [
      "Nếu giao diện hiển thị số lượng Phiên đã tiến hành hoặc những chỉ số tổng hợp khác, chúng phản ánh các sự kiện phần mềm đã được ghi nhận trong phạm vi dữ liệu hiện có. Những chỉ số đó không phải là phép đo trực tiếp lượng tập trung đã đạt được.",
      "Việc cộng tổng thời lượng các khoảng thời gian được cho phép như một phép tính số học, nhưng không xác nhận sự gia tăng tương ứng của kỹ năng duy trì sự chú ý. Người dùng không có nghĩa vụ gán ý nghĩa tâm lý cho con số tổng cộng.",
    ],
  },
  {
    id: "3.7.4",
    title: "Khả năng so sánh giữa các Phiên khác nhau",
    paragraphs: [
      "Các Phiên có thể khác nhau về điều kiện bên ngoài, nhiệm vụ được lựa chọn và cảm nhận chủ quan của Người dùng. Thời lượng bằng nhau không đồng nghĩa với độ khó bằng nhau hoặc tính hữu ích giống nhau.",
      "Việc so sánh nhiều Phiên được cho phép vì mục đích cá nhân; tuy nhiên, kết quả so sánh đó không tạo thành bảng xếp hạng chung cho mọi Người dùng và không xác nhận sự vượt trội của người này so với người khác.",
    ],
  },
  {
    id: "3.8.1",
    title: "Phiên không có mục tiêu được xác định",
    paragraphs: [
      "Người dùng có thể khởi tạo Phiên mà chưa xác định trước một nhiệm vụ cụ thể. Việc không có mục tiêu được diễn đạt rõ ràng không cản trở hoạt động của bộ đếm thời gian nếu giao diện không yêu cầu bắt buộc phải nêu mục tiêu.",
      "Phiên như vậy không được coi là chưa diễn ra về mặt kỹ thuật chỉ vì ý định chưa được xác định rõ. Việc đánh giá tính hữu ích cá nhân của Phiên vẫn thuộc quyền Người dùng.",
    ],
  },
  {
    id: "3.8.2",
    title: "Phiên diễn ra trong trạng thái nghi ngờ",
    paragraphs: [
      "Sự nghi ngờ về tính cần thiết của Phiên, hiệu quả của Phiên hoặc sự phù hợp của thời điểm đã chọn không hủy bỏ ý nghĩa kỹ thuật của hành động kích hoạt đã thực hiện. Người dùng có quyền xem xét lại những kỳ vọng của bản thân trong khi giao diện đang hoạt động.",
      "Công ty không coi sự bất đồng trong nội tâm Người dùng đối với lợi ích dự kiến của Phiên là lệnh hủy bỏ. Để thay đổi trạng thái chương trình, cần thực hiện hành động đã quy định hoặc phải xảy ra sự kiện kỹ thuật tương ứng.",
    ],
  },
  {
    id: "3.8.3",
    title: "Phiên không có hiệu quả chủ quan dễ nhận thấy",
    paragraphs: [
      "Sau khi Phiên kết thúc, Người dùng có thể không nhận thấy thay đổi nào về sự chú ý, tâm trạng hoặc hiệu quả hoạt động. Việc không có hiệu quả dễ nhận thấy không đồng nghĩa với việc khoảng thời gian phần mềm chưa từng tồn tại.",
      "Công ty không bảo đảm rằng một trải nghiệm cụ thể sẽ xuất hiện khi quá trình đếm thời gian kết thúc. Người dùng có quyền coi Phiên là không hữu ích đối với bản thân mà không cần phủ nhận việc Phiên đã được tiến hành về mặt kỹ thuật.",
    ],
  },
  {
    id: "3.8.4",
    title: "Phân biệt cuối cùng giữa thủ tục và kết quả",
    paragraphs: [
      "Trong phạm vi phần này, việc kích hoạt, diễn biến và hoàn tất Phiên thuộc về thủ tục được giao diện thiết lập, trong khi sự tập trung và tính hữu ích cá nhân thuộc về những tình huống được đánh giá riêng biệt. Không được thay thế các phạm trù này cho nhau.",
      "Một Phiên đã hoàn tất xác nhận việc thực hiện chuỗi thời gian đã quy định trong phạm vi thông tin kỹ thuật hiện có. Phiên đó không chứng nhận sự thành công của quá trình tư duy, việc không có xao nhãng hoặc việc đạt được một mục tiêu mà Người dùng thậm chí có thể chưa từng xác định.",
    ],
  },
] satisfies AgreementSection;
