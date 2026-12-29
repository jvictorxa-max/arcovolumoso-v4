(function(){
  window.dataLayer = window.dataLayer || [];

  // O PageView é disparado pela tag base do Meta Pixel no GTM (All Pages).
  // Este arquivo só envia os eventos da oferta para o dataLayer.
  window.dataLayer.push({
    event: 'view_content',
    content_name: 'Arcos Orgânico Volumoso - Biblioteca da Decoradora',
    content_category: 'Biblioteca de modelos de arcos',
    content_ids: ['biblioteca-completa', 'biblioteca-essencial'],
    content_type: 'product',
    value: 47,
    currency: 'BRL'
  });

  var params = new URLSearchParams(window.location.search);
  var keep = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];

  document.querySelectorAll('a[href*="pay.kiwify.com.br"]').forEach(function(a){
    try {
      var url = new URL(a.href);
      keep.forEach(function(k){
        var v = params.get(k);
        if (v) url.searchParams.set(k, v);
      });
      a.href = url.toString();
    } catch (e) {}

    a.addEventListener('click', function(){
      var plan = a.getAttribute('data-plan') || 'completa';
      var value = parseFloat(a.getAttribute('data-value') || '47');
      window.dataLayer.push({
        event: 'initiate_checkout',
        plan: plan,
        content_name: plan === 'essencial' ? 'Biblioteca Essencial' : 'Biblioteca Completa',
        content_ids: [plan === 'essencial' ? 'biblioteca-essencial' : 'biblioteca-completa'],
        content_type: 'product',
        value: value,
        currency: 'BRL',
        num_items: 1
      });
    });
  });
})();
