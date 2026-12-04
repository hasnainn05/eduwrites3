// WhatsApp is EduWrites' only live-chat channel.
export const WHATSAPP_NUMBER = "447490324140";
export const WHATSAPP_DISPLAY = "+44 7490 324140";

export const whatsappUrl = (text = "Hi EduWrites, I need help with my order.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
