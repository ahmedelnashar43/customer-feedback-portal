import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@chakra-ui/react';

const products = [
  { name: ['Milk', 'الحليب', 'شیر'], note: ['Register customer complaints in one place.', 'سجّل شكاوى العملاء في مكان واحد.', 'سکاڵاکانی کڕیاران لە یەک شوێن تۆمار بکە.'], position: '0% 0%' },
  { name: ['Yogurt', 'الزبادي', 'ماست'], note: ['Collect feedback through your own shareable form.', 'اجمع الملاحظات عبر نموذجك القابل للمشاركة.', 'لە فۆڕمی تایبەتی خۆتەوە بۆچوون کۆ بکەرەوە.'], position: '100% 0%' },
  { name: ['Cheese', 'الجبن', 'پەنیر'], note: ['Track every investigation through to resolution.', 'تابع كل تحقيق حتى حله.', 'هەر لێکۆڵینەوەیەک تا چارەسەرکردنی بەدواداچوونی بۆ بکە.'], position: '0% 50%' },
  { name: ['Butter', 'الزبدة', 'کەرە'], note: ['Organize cases by product, priority, and status.', 'نظّم الحالات حسب المنتج والأولوية والحالة.', 'کەیسەکان بە پێی بەرهەم و گرنگی و دۆخ ڕێک بخە.'], position: '100% 50%' },
  { name: ['Kefir', 'الكفير', 'کەفیر'], note: ['Spot recurring issues in your analytics.', 'اكتشف المشكلات المتكررة في التحليلات.', 'کێشە دووبارەبووەکان لە شیکردنەوەدا بدۆزەوە.'], position: '0% 100%' },
  { name: ['Ice cream', 'الآيس كريم', 'بەستەنی'], note: ['Export case reports when your team needs them.', 'صدّر تقارير الحالات عندما يحتاجها فريقك.', 'کاتێک تیمەکەت پێویستی بوو، ڕاپۆرتەکان هەناردە بکە.'], position: '100% 100%' },
  { name: ['Mozzarella', 'الموزاريلا', 'مۆزارێلا'], note: ['Give customers a direct way to report issues.', 'امنح العملاء طريقة مباشرة للإبلاغ عن المشكلات.', 'ڕێگایەکی ڕاستەوخۆ بدە بە کڕیاران بۆ ڕاپۆرتکردنی کێشەکان.'], position: '0% 0%', extra: true },
  { name: ['Cream', 'القشدة', 'قەیماغ'], note: ['Keep the details of each case together.', 'احتفظ بتفاصيل كل حالة في مكان واحد.', 'وردەکارییەکانی هەر کەیسێک لە یەک شوێن هەڵبگرە.'], position: '100% 0%', extra: true },
  { name: ['Chocolate milk', 'حليب الشوكولاتة', 'شیری چۆکلێت'], note: ['Find past complaints with search and filters.', 'اعثر على الشكاوى السابقة بالبحث والفلاتر.', 'سکاڵا پێشووترەکان بە گەڕان و فلتەر بدۆزەوە.'], position: '0% 100%', extra: true },
  { name: ['Cottage cheese', 'الجبن القريش', 'پەنیری کۆتاژ'], note: ['Review complaints in your private workspace.', 'راجع الشكاوى في مساحة العمل الخاصة بك.', 'سکاڵاکان لە شوێنی کاری تایبەتت پێداچوونەوە بکە.'], position: '100% 100%', extra: true },
];

const translations = {
  en: ['Dairy product showcase', 'Pause slideshow', 'Play slideshow'],
  ar: ['عرض منتجات الألبان', 'إيقاف العرض مؤقتًا', 'تشغيل العرض'],
  ku: ['نمایشی بەرهەمە شیرییەکان', 'وەستاندنی پیشاندان', 'لێدانی پیشاندان'],
};

export default function ProductCarousel({ language, actionHref, actionLabel }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const prefersReducedMotion = usePrefersReducedMotion();
  const [playOverride, setPlayOverride] = useState(null);
  const playing = playOverride ?? !prefersReducedMotion;
  const [title, pause, play] = translations[language] || translations.en;
  const nameIndex = language === 'ar' ? 1 : language === 'ku' ? 2 : 0;
  const product = products[index];

  useEffect(() => {
    if (!playing) return undefined;

    const timer = window.setTimeout(() => {
      setDirection('next');
      setIndex((index + 1) % products.length);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  function select(target, travel) {
    setDirection(travel);
    setIndex((target + products.length) % products.length);
  }

  function handleKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const forward = event.key === (nameIndex ? 'ArrowLeft' : 'ArrowRight');
    select(index + (forward ? 1 : -1), forward ? 'next' : 'previous');
  }

  return (
    <section className="product-carousel" aria-label={title} onKeyDown={handleKey}>
      <div className="product-carousel__stage">
        <div
          key={index}
          className="product-carousel__slide"
          data-direction={direction}
          style={{
            '--product-position': product.position,
            '--product-image': `url("${process.env.PUBLIC_URL}/${product.extra ? 'dairy-products-extra' : 'dairy-products'}.webp")`,
            '--product-sheet-size': product.extra ? '200% 200%' : '200% 300%',
            '--product-art-width': product.extra ? '150cqh' : '225cqh',
            '--product-art-height': product.extra ? '66.67cqw' : '44.45cqw',
          }}
        >
          <div className="product-carousel__art" aria-hidden="true" />
          <div className="product-carousel__copy dairy-container" aria-live={playing ? 'off' : 'polite'}>
            <h1>{product.name[nameIndex]}</h1>
            <p>{product.note[nameIndex]}</p>
          </div>
        </div>
        <div className="product-carousel__toolbar dairy-container">
          <a className="product-carousel__action" href={actionHref}>{actionLabel}</a>
          <button type="button" className="product-carousel__playback" aria-label={playing ? pause : play}
            onClick={() => setPlayOverride(!playing)}>
            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
          </button>
          <div className="product-carousel__choices">
            {products.map(({ name }, position) => (
              <button type="button" key={name[0]} aria-label={name[nameIndex]}
                aria-current={position === index ? 'true' : undefined}
                onClick={() => select(position, position < index ? 'previous' : 'next')} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
