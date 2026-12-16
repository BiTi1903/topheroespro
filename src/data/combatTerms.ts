export const combatTerms = [
  { vi: "Hút máu", en: "Lifesteal", meanings: [
    {
      vi: "Hồi lại HP dựa trên lượng sát thương gây ra bằng đòn đánh thường hoặc kỹ năng. Tỷ lệ hồi phục phụ thuộc vào giá trị thuộc tính Hút máu và chịu ảnh hưởng bởi “Tỷ lệ được trị liệu”. Sát thương từ các hiệu ứng duy trì (như [Thiêu đốt]) không kích hoạt Hút máu.",
      en: "Restores HP based on damage dealt by normal attacks or skills. Recovery depends on Lifesteal and Healing Received. Damage over time, such as Burning, does not trigger Lifesteal.",
    },
  ] },
  { vi: "Đỡ Đòn", en: "Block", meanings: [
    {
      vi: "Khi chịu sát thương từ đòn đánh thường hoặc kỹ năng, có xác suất kích hoạt hiệu ứng Đỡ Đòn. Khi kích hoạt, sát thương nhận vào giảm 50%.",
      en: "Normal attacks and skills have a chance to be blocked. Blocking reduces incoming damage by 50%.",
    },
  ] },
  { vi: "Phá Giáp", en: "Armor Penetration", meanings: [
    {
      vi: "Khi tấn công trúng mục tiêu, giảm xác suất kích hoạt hiệu ứng Đỡ Đòn của mục tiêu.",
      en: "On hit, reduces the target’s chance to Block.",
    },
    {
      vi: "Khi gây sát thương, giảm hiệu quả giảm sát thương của mục tiêu do Phòng Thủ mang lại.",
      en: "Reduces the damage mitigation the target gains from Defense.",
    },
  ] },
  { vi: "Tỷ Lệ Hồi Phụ", en: "Healing Bonus", meanings: [
    {
      vi: "Tăng hiệu quả hồi máu mà bản thân tạo ra.",
      en: "Increases the effectiveness of healing you provide.",
    },
  ] },
  { vi: "Tỷ Lệ Hưởng Hồi Phục", en: "Healing Received", meanings: [
    {
      vi: "Tăng hiệu quả hồi máu và hút máu mà bản thân nhận được.",
      en: "Increases the healing and Lifesteal you receive.",
    },
  ] },
  { vi: "Chính Xác", en: "Accuracy", meanings: [
    {
      vi: "Khi tấn công, giảm xác suất kích hoạt Né Đòn của mục tiêu. Tỷ lệ Chính Xác cơ bản là 100%.",
      en: "Reduces the target’s chance to Dodge. Base Accuracy is 100%.",
    },
  ] },
  { vi: "Né Đòn", en: "Dodge", meanings: [
    {
      vi: "Khi chịu sát thương từ đòn đánh thường hoặc kỹ năng, có xác suất kích hoạt hiệu ứng Né Đòn. Khi kích hoạt, không chịu sát thương và cũng miễn nhiễm với các hiệu ứng kèm theo đòn đánh đó.",
      en: "When hit by a normal attack or skill, you have a chance to avoid all damage and associated effects of that hit.",
    },
  ] },
  { vi: "Bạo Kích", en: "Critical Hit", meanings: [
    {
      vi: "Khi gây sát thương bằng đòn đánh thường hoặc kỹ năng, có xác suất kích hoạt hiệu ứng Bạo Kích. Sát thương của đòn này tăng dựa trên chỉ số Sát Thương Bạo Kích của bản thân và Giảm Sát Thương Bạo Kích của mục tiêu. Sát Thương Chuẩn không bị ảnh hưởng bởi Bạo Kích.",
      en: "Normal attacks and skills may deal a critical hit. Extra damage depends on your Critical Damage and the target’s Critical Damage Reduction. True Damage cannot crit.",
    },
  ] },
  { vi: "Kháng Bạo", en: "Critical Resistance", meanings: [
    {
      vi: "Khi bị tấn công, giảm xác suất bị đánh Bạo Kích.",
      en: "Reduces the chance of receiving a critical hit.",
    },
  ] },
  { vi: "Sát Thương Bạo Kích", en: "Critical Damage", meanings: [
    {
      vi: "Tăng lượng sát thương gây ra khi kích hoạt Bạo Kích. Giá trị cơ bản là 50%.",
      en: "Increases the damage dealt by critical hits. The base bonus is 50%.",
    },
  ] },
  { vi: "Giảm Sát Thương Bạo Kích", en: "Critical Damage Reduction", meanings: [
    {
      vi: "Giảm sát thương nhận vào từ các đòn Bạo Kích.",
      en: "Reduces damage taken from critical hits.",
    },
  ] },
  { vi: "Tăng ST", en: "Damage Increase", meanings: [
    {
      vi: "Khi gây sát thương bằng đòn đánh thường hoặc kỹ năng, sát thương gây ra tăng theo chỉ số Tăng ST. Sát Thương Chuẩn không bị ảnh hưởng bởi hiệu ứng này.",
      en: "Increases damage dealt by normal attacks and skills. Does not affect True Damage.",
    },
  ] },
  { vi: "Giảm ST", en: "Damage Reduction", meanings: [
    {
      vi: "Khi chịu sát thương từ đòn đánh thường hoặc kỹ năng, sát thương nhận vào giảm theo chỉ số Giảm ST. Sát Thương Chuẩn không bị ảnh hưởng bởi hiệu ứng này.",
      en: "Reduces damage taken from normal attacks and skills. Does not affect True Damage.",
    },
  ] },
  { vi: "Tăng ST Kỹ Năng", en: "Skill Damage Increase", meanings: [
    {
      vi: "Khi gây sát thương bằng kỹ năng, lượng Tăng ST được cộng thêm chỉ số Tăng ST Kỹ Năng của bản thân.",
      en: "Adds to Damage Increase when dealing skill damage.",
    },
  ] },
  { vi: "Giảm ST Kỹ Năng", en: "Skill Damage Reduction", meanings: [
    {
      vi: "Khi chịu sát thương từ kỹ năng, lượng Giảm ST được cộng thêm chỉ số Giảm ST Kỹ Năng của bản thân.",
      en: "Adds to Damage Reduction when taking skill damage.",
    },
  ] },
  { vi: "Tăng ST Đánh Thường", en: "Normal Attack Damage Increase", meanings: [
    {
      vi: "Khi gây sát thương bằng đòn đánh thường, lượng Tăng ST được cộng thêm chỉ số Tăng ST Đánh Thường của bản thân.",
      en: "Adds to Damage Increase when dealing normal attack damage.",
    },
  ] },
  { vi: "Giảm ST Đánh Thường", en: "Normal Attack Damage Reduction", meanings: [
    {
      vi: "Khi chịu sát thương từ đòn đánh thường, lượng Giảm ST được cộng thêm chỉ số Giảm ST Đánh Thường của bản thân.",
      en: "Adds to Damage Reduction when taking normal attack damage.",
    },
  ] },
  { vi: "Phòng Thủ", en: "Defense", meanings: [
    {
      vi: "Khi chịu sát thương, sát thương nhận vào được giảm theo chỉ số Phòng Thủ, tối đa giảm 30%. Sát Thương Chuẩn không bị ảnh hưởng bởi Phòng Thủ.",
      en: "Reduces incoming damage by up to 30% based on Defense. Does not affect True Damage.",
    },
  ] },
  { vi: "Sĩ Khí", en: "Morale", meanings: [
    {
      vi: "Trong trận có Sĩ Khí, bên có Sĩ Khí cao hơn sẽ gây nhiều sát thương hơn dựa theo tỉ lệ chênh lệch, tối đa tăng 300%.",
      en: "In battles with Morale, the side with higher Morale deals up to 300% more damage based on the relative difference.",
    },
  ] },
  { vi: "Tăng Giá Trị Khiên", en: "Shield Strength", meanings: [
    {
      vi: "Tăng giá trị hấp thụ của tất cả các Khiên mà bản thân tạo ra.",
      en: "Increases the absorption capacity of all shields you create.",
    },
  ] },
  { vi: "Phá Khiên", en: "Shield Break", meanings: [
    {
      vi: "Khi gây sát thương, gây thêm sát thương lên Khiên của mục tiêu. Chỉ có thể làm vỡ Khiên do hết hấp thụ, không gây giảm máu trực tiếp.",
      en: "Deals extra damage to shields. This bonus can only deplete the shield and does not directly reduce HP.",
    },
  ] },
  { vi: "Tốc Độ Đánh", en: "Attack Speed", meanings: [
    {
      vi: "Giảm khoảng thời gian giữa các đòn đánh thường, giúp tấn công nhanh hơn.",
      en: "Shortens the interval between normal attacks.",
    },
  ] },
  { vi: "Choáng", en: "Stun", meanings: [
    {
      vi: "Không thể di chuyển hoặc sử dụng kỹ năng chủ động. Thuộc loại hiệu ứng khống chế.",
      en: "Prevents movement and active skill use. A control effect.",
    },
  ] },
  { vi: "Hất Tung", en: "Knock Up", meanings: [
    {
      vi: "Bị hất lên không trung, không thể sử dụng kỹ năng chủ động trong thời gian hiệu ứng. Thuộc loại khống chế.",
      en: "Launches the target into the air, preventing active skill use while airborne. A control effect.",
    },
  ] },
  { vi: "Đẩy Lùi", en: "Knockback", meanings: [
    {
      vi: "Bị đẩy lùi một khoảng cách nhất định, trong lúc bị đẩy không thể sử dụng kỹ năng chủ động. Thuộc loại khống chế.",
      en: "Pushes the target back, preventing active skill use during displacement. A control effect.",
    },
  ] },
  { vi: "Đóng Băng", en: "Freeze", meanings: [
    {
      vi: "Không thể di chuyển hoặc sử dụng kỹ năng chủ động. Thuộc loại hiệu ứng khống chế.",
      en: "Prevents movement and active skill use. A control effect.",
    },
  ] },
  { vi: "Hóa Đá", en: "Petrify", meanings: [
    {
      vi: "Không thể di chuyển hoặc sử dụng kỹ năng chủ động. Thuộc loại hiệu ứng khống chế.",
      en: "Prevents movement and active skill use. A control effect.",
    },
  ] },
  { vi: "Tê Liệt", en: "Paralysis", meanings: [
    {
      vi: "Bị hạn chế hành động, không thể sử dụng kỹ năng chủ động trong thời gian hiệu lực. Thuộc loại hiệu ứng khống chế.",
      en: "Restricts actions and prevents active skill use for the duration. A control effect.",
    },
  ] },
  { vi: "Khiêu Khích", en: "Taunt", meanings: [
    {
      vi: "Buộc đòn đánh thường của kẻ địch chuyển hướng tấn công vào người sử dụng Khiêu Khích. Là hiệu ứng bất lợi.",
      en: "Forces enemies to direct normal attacks at the caster. A debuff.",
    },
  ] },
  { vi: "Thiêu Đốt", en: "Burning", meanings: [
    {
      vi: "Trong trạng thái Thiêu Đốt, mục tiêu sẽ nhận sát thương định kỳ theo thời gian. Là hiệu ứng bất lợi.",
      en: "Deals periodic damage over time. A debuff.",
    },
  ] },
  { vi: "Xuất Huyết", en: "Bleeding", meanings: [
    {
      vi: "Mục tiêu bị Xuất Huyết sẽ nhận thêm sát thương từ mọi nguồn. Là hiệu ứng bất lợi.",
      en: "Increases damage taken from all sources. A debuff.",
    },
  ] },
  { vi: "Trúng Độc", en: "Poison", meanings: [
    {
      vi: "Giảm tốc độ tấn công của mục tiêu. Là hiệu ứng bất lợi.",
      en: "Reduces the target’s Attack Speed. A debuff.",
    },
  ] },
  { vi: "Câm Lặng", en: "Silence", meanings: [
    {
      vi: "Không thể sử dụng kỹ năng chủ động. Là hiệu ứng bất lợi.",
      en: "Prevents active skill use. A debuff.",
    },
  ] },
  { vi: "Suy Yếu", en: "Weaken", meanings: [
    {
      vi: "Mục tiêu chịu sát thương tăng lên một tỷ lệ nhất định. Là hiệu ứng bất lợi.",
      en: "Increases damage taken by a percentage. A debuff.",
    },
  ] },
  { vi: "Tan Khiên", en: "Shield Vulnerability", meanings: [
    {
      vi: "Khi chịu sát thương, Khiên của bản thân sẽ nhận thêm sát thương. Chỉ khiến Khiên bị phá vỡ do hết giá trị hấp thụ, không gây giảm máu thêm. Là hiệu ứng bất lợi.",
      en: "Shields take extra damage. The extra damage can only deplete the shield and does not reduce HP. A debuff.",
    },
  ] },
  { vi: "Cấm Hồi Máu", en: "Healing Block", meanings: [
    {
      vi: "Mục tiêu bị Cấm Hồi Máu không thể khôi phục HP bằng kỹ năng trị liệu hoặc hiệu ứng Hút Máu. Là hiệu ứng bất lợi.",
      en: "Prevents HP recovery through healing skills or Lifesteal. A debuff.",
    },
  ] },
  { vi: "Trói Buộc", en: "Bind", meanings: [
    {
      vi: "Không thể di chuyển hoặc sử dụng kỹ năng chủ động, không thể được đồng minh chọn làm mục tiêu và bị cấm hồi máu. Là trạng thái đặc biệt.",
      en: "Prevents movement, active skill use, targeting by allies and healing. A special state.",
    },
  ] },
  { vi: "Hoảng Sợ", en: "Fear", meanings: [
    {
      vi: "Mất kiểm soát và tự động di chuyển ngược lại trong thời gian ngắn. Là trạng thái đặc biệt.",
      en: "Briefly causes the target to lose control and move in the opposite direction. A special state.",
    },
  ] },
  { vi: "Định Thân", en: "Immobilize", meanings: [
    {
      vi: "Không thể hành động. Là trạng thái đặc biệt.",
      en: "Prevents all actions. A special state.",
    },
  ] },
  { vi: "Bất Tử", en: "Immortality", meanings: [
    {
      vi: "HP không giảm dưới 1, miễn khống chế và mọi sát thương nhận vào chỉ còn 1. Là trạng thái đặc biệt.",
      en: "HP cannot drop below 1. Grants immunity to control and reduces all incoming damage to 1 per hit. A special state.",
    },
  ] },
  { vi: "Giảm Giới Hạn HP", en: "Max HP Reduction", meanings: [
    {
      vi: "Khi bị thương trong trận, một phần HP mất đi sẽ chuyển thành “vết thương nặng” (phần máu màu xám trên thanh HP), phần này không thể hồi phục trong suốt trận chiến.",
      en: "Part of the HP lost in battle becomes a severe wound, shown in gray on the HP bar. This portion cannot be healed during the battle.",
    },
  ] },
  { vi: "Tăng Giới Hạn HP", en: "Max HP Increase", meanings: [
    {
      vi: "Một số hiệu ứng buff có thể tạm thời tăng Giới Hạn HP. Khi tăng, HP hiện tại cũng được cộng thêm tương ứng. Khi buff kết thúc, HP tối đa giảm về mức cũ và HP hiện tại bị trừ tương ứng.",
      en: "Some buffs temporarily increase maximum HP and add the same amount to current HP. Both values decrease by that amount when the buff expires.",
    },
  ] },
  { vi: "Công Kích Cuối", en: "Final Attack", meanings: [
    {
      vi: "Khi anh hùng mất máu khiến số lượng binh lính giảm, chỉ số Tấn Công cũng giảm theo. Tuy nhiên Công kích Cuối Cùng không bị ảnh hưởng bởi yếu tố này.",
      en: "When a hero loses HP and troop numbers drop, Attack decreases. Final Attack is unaffected.",
    },
  ] },
  { vi: "Hiệu Lực Khi Lên Đội/Khi Bắt Đầu Trận", en: "On Deployment / At Battle Start", meanings: [
    {
      vi: "Thuộc tính kích hoạt khi Lên Đội sẽ hiển thị trong bảng chỉ số. Hiệu ứng kích hoạt khi Bắt Đầu Trận sẽ không hiển thị trên bảng.",
      en: "Stats activated on deployment appear in the stats panel. Effects activated at battle start do not.",
    },
  ] },
  { vi: "Kỹ Năng Chủ Động", en: "Active Skill", meanings: [
    {
      vi: "Kỹ năng có thời gian hồi chiêu và động tác thi triển riêng. Người chơi hoặc AI sẽ kích hoạt khi hội đủ điều kiện.",
      en: "A skill with its own cooldown and casting animation. The player or AI activates it when its conditions are met.",
    },
  ] },
];
