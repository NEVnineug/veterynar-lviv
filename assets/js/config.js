/* =====================================================================
   Налаштування сайту «Ветсервіс»
   ---------------------------------------------------------------------
   endpoint — куди надсилаються заявки з форм.
     За замовчуванням — існуючий обробник WordPress на veterynar-lviv.com.ua
     (admin-post.php) з ТИМИ САМИМИ назвами полів, що й на попередньому сайті:
       запис:   action=clinic_appointment_submit, clinic_id, client_name, client_phone, visit_purpose
       онлайн:  action=online_consultation_submit, name, phone, purpose, agree
     Тож сповіщення адміністраторам клінік приходитимуть як раніше.
     Можна замінити на будь-який вебхук (Make, Zapier, n8n, власний API) і
     перемкнути format на 'json' — тоді надсилається JSON з усіма полями.
   paymentUrl — сторінка оплати онлайн-консультації (WayForPay).
   ===================================================================== */
window.VETSERVICE = {
  endpoint: 'https://veterynar-lviv.com.ua/wp-admin/admin-post.php',
  format: 'wordpress', // 'wordpress' | 'json'
  paymentUrl: 'https://secure.wayforpay.com/button/b835d1fe22c39',
  // id клінік у WordPress (значення clinic_id з попереднього сайту)
  clinics: {
    likuvalna: { wpId: '232', street: 'вул. Лікувальна, 7', phone: '+38 (098) 717-29-34', tel: '+380987172934' },
    upa: { wpId: '233', street: 'вул. Героїв УПА, 51А', phone: '+38 (097) 131-74-35', tel: '+380971317435' },
    rubchaka: { wpId: '234', street: 'вул. Івана Рубчака, 21Б', phone: '+38 (067) 743-86-40', tel: '+380677438640' },
    kalyny: { wpId: '235', street: 'просп. Червоної Калини, 64', phone: '+38 (097) 131-74-28', tel: '+380971317428' },
  },
  // Графік (Europe/Kyiv): 0 — неділя
  hours: { 0: ['09:00', '16:00'], 1: ['09:00', '18:00'], 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['09:00', '18:00'], 5: ['09:00', '18:00'], 6: ['09:00', '18:00'] },
};
