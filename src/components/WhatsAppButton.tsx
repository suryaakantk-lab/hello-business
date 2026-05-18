export default function WhatsAppButton() {
  const phoneNumber = '918308668794';
  const message = 'Hello, I would like to inquire about your taxation and accounting services.';

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-110 hover:shadow-xl transition-all duration-300"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24"
        className="w-8 h-8"
      >
        <path d="M11.996 2.005c-5.517 0-9.997 4.478-9.997 9.996 0 1.944.538 3.822 1.564 5.485L2.006 22l4.634-1.503a9.969 9.969 0 005.356 1.523c5.513 0 9.993-4.479 9.993-9.996 0-5.518-4.48-9.997-9.993-9.997zM12 19.98c-1.637 0-3.238-.423-4.646-1.22l-.332-.187-3.454 1.12.92-3.324-.216-.34A7.95 7.95 0 014.04 12c0-4.382 3.567-7.948 7.96-7.948 4.391 0 7.957 3.566 7.957 7.948 0 4.384-3.566 7.95-7.957 7.95zm4.359-5.96c-.238-.118-1.414-.698-1.632-.777-.217-.08-.376-.118-.535.119-.158.238-.616.777-.755.936-.139.158-.278.179-.516.06-.239-.119-1.01-.373-1.92-1.183-.708-.63-1.188-1.408-1.326-1.646-.14-.239-.015-.368.104-.486.107-.107.239-.278.356-.418.118-.14.158-.238.238-.396.08-.16.039-.298-.02-.417-.06-.119-.535-1.29-.733-1.765-.194-.464-.39-.4-.534-.407-.14-.007-.298-.01-.456-.01-.158 0-.417.06-.635.297-.218.238-.832.813-.832 1.983 0 1.171.852 2.302.97 2.46.12.16 1.677 2.56 4.062 3.535 2.385.975 2.385.656 2.822.616.436-.04 1.414-.576 1.612-1.132.199-.556.199-1.033.14-1.132-.059-.099-.217-.158-.455-.277z"/>
      </svg>
    </a>
  );
}
