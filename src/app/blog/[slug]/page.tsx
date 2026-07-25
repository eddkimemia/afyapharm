'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';
import { BlogSidebar } from '@/components/blog/BlogSidebar';

const fallbackPosts: Record<string, { title: string; content: string; date?: string; category?: string; excerpt: string }> = {
  'how-to-boost-immunity-naturally': {
    title: 'How to Boost Your Immunity Naturally',
    date: '2025-06-15', category: 'Wellness',
    excerpt: 'Discover natural ways to strengthen your immune system with vitamins, diet, and lifestyle changes.',
    content: `<p>A strong immune system is your body's first line of defense against infections and illnesses. In Kenya's tropical climate, where seasonal changes and urban lifestyles can take a toll on our health, building natural immunity is more important than ever.</p>
<h2>1. Eat a Rainbow Every Day</h2>
<p>Your immune system thrives on variety. Kenyan superfoods like <strong>kales (sukumawiki)</strong>, <strong>amaranth (terere)</strong>, <strong>pumpkin leaves</strong>, and <strong>cowpeas</strong> are packed with vitamins A, C, and E. Add <strong>vitamin C-rich fruits</strong> like mangoes, oranges, papayas, and passion fruits to your daily diet.</p>
<h2>2. Prioritize Quality Sleep</h2>
<p>Adults need <strong>7-9 hours</strong> of quality sleep each night. During deep sleep, your body produces <strong>cytokines</strong> — proteins that fight infection and inflammation. Reduce screen time before bed and keep your bedroom cool and dark.</p>
<h2>3. Stay Active Outdoors</h2>
<p>Regular moderate exercise — a 30-minute brisk walk, jogging, or cycling — improves blood circulation and flushes bacteria from your lungs. Morning walks also give you <strong>vitamin D from sunlight</strong>, which is crucial for immune function.</p>
<h2>4. Manage Stress Levels</h2>
<p>Chronic stress raises <strong>cortisol</strong> levels, which suppresses immune function. Practice deep breathing, meditation, or take up a hobby. Even 10 minutes of quiet reflection daily can make a difference.</p>
<h2>5. Stay Hydrated with Safe Water</h2>
<p>Drink at least <strong>8 glasses of clean water</strong> daily. Herbal teas like <strong>ginger, lemon, and honey</strong>, <strong>moringa tea</strong>, and fresh coconut water are excellent immune boosters available locally.</p>
<h2>6. Consider Key Supplements</h2>
<p>Fill nutritional gaps with: <strong>Vitamin C 1000mg</strong> for immune support, <strong>Zinc 15mg</strong> for cell function, <strong>Vitamin D3</strong> especially if you spend most of your time indoors, and <strong>Probiotics</strong> for gut health (70% of immune cells live in your gut). Always consult your pharmacist or doctor before starting supplements.</p>
<h2>7. Practice Good Hygiene</h2>
<p>Wash hands frequently with soap, keep your living space ventilated, and avoid touching your face. Simple habits go a long way in preventing infections.</p>
<p class="text-sm text-muted-foreground mt-6"><em>Visit Afya Pharmacy for quality immune support supplements and vitamins. Our pharmacists are always ready to advise you.</em></p>`,
  },
  'managing-diabetes-in-kenya': {
    title: 'Managing Diabetes in Kenya: A Complete Guide',
    date: '2025-06-10', category: 'Diabetes',
    excerpt: 'Everything you need to know about diabetes management, from monitoring to medication and diet.',
    content: `<p>Diabetes affects over <strong>500,000 Kenyans</strong>, and many more remain undiagnosed. With proper management, people with diabetes can live full, healthy, and active lives. This guide covers everything you need to know about managing diabetes in Kenya.</p>
<h2>Understanding Diabetes</h2>
<p><strong>Type 2 diabetes</strong> is the most common form in Kenya. It occurs when your body becomes resistant to insulin or doesn't produce enough. Risk factors include family history, being overweight, physical inactivity, and poor diet.</p>
<h2>Monitoring Your Blood Sugar</h2>
<p>Regular monitoring is essential. Use a reliable glucometer with test strips to track your levels. <strong>Target ranges:</strong></p>
<ul>
<li><strong>Fasting:</strong> 4.4 — 7.0 mmol/L</li>
<li><strong>Post-meal (2 hours):</strong> Below 10.0 mmol/L</li>
<li><strong>HbA1c:</strong> Below 7% (check every 3 months)</li>
</ul>
<p>Afya Pharmacy stocks a range of <strong>Accu-Chek</strong> and <strong>OneTouch</strong> glucometers at affordable prices.</p>
<h2>Medication</h2>
<p><strong>Metformin</strong> is the first-line medication for type 2 diabetes. Your doctor may add <strong>Gliclazide</strong> or <strong>Insulin</strong> depending on your blood sugar levels. <em>Always take medications as prescribed and never skip doses.</em></p>
<h2>Kenyan Diet Tips for Diabetes</h2>
<ul>
<li>Choose <strong>whole grains</strong> like brown rice, millet, and sorghum over refined maize flour</li>
<li>Eat more <strong>legumes</strong> — beans, lentils, green grams — they have a low glycemic index</li>
<li>Include <strong>lean protein</strong> like fish, chicken without skin, and eggs</li>
<li>Load up on <strong>non-starchy vegetables</strong> — kachumbari, sukumawiki, broccoli</li>
<li>Limit <strong>sugary chai, sodas, and packaged juices</strong></li>
<li>Use <strong>healthy fats</strong> — avocado, olive oil, nuts</li>
</ul>
<h2>Exercise</h2>
<p>Physical activity helps control blood sugar by improving insulin sensitivity. Aim for <strong>30 minutes of moderate exercise</strong> most days — walking, swimming, cycling, or even dancing to Kenyan music!</p>
<h2>Regular Check-ups</h2>
<p>Visit your doctor every <strong>3-6 months</strong> for HbA1c tests, foot exams, and eye checks. Diabetes complications are preventable with proper care.</p>
<p class="text-sm text-muted-foreground mt-6"><em>Afya Pharmacy offers free blood sugar screening and diabetes counseling. Visit any branch for personalized advice.</em></p>`,
  },
  'understanding-your-blood-pressure-numbers': {
    title: 'Understanding Your Blood Pressure Numbers',
    date: '2025-06-05', category: 'Heart Health',
    excerpt: 'Learn what blood pressure readings mean and how to maintain healthy levels for optimal heart health.',
    content: `<p>High blood pressure (hypertension) is often called the <strong>"silent killer"</strong> because it has no symptoms but can lead to heart attacks, strokes, and kidney failure. In Kenya, nearly <strong>1 in 4 adults</strong> has high blood pressure — and many don't know it.</p>
<h2>What the Numbers Mean</h2>
<p>Blood pressure is measured as two numbers: <strong>Systolic (top)</strong> — pressure when your heart beats — and <strong>Diastolic (bottom)</strong> — pressure when your heart rests between beats.</p>
<ul>
<li><strong>Normal:</strong> Below 120/80</li>
<li><strong>Elevated:</strong> 120–129 / Below 80</li>
<li><strong>High Stage 1:</strong> 130–139 / 80–89</li>
<li><strong>High Stage 2:</strong> 140+ / 90+</li>
<li><strong>Crisis:</strong> 180+ / 120+ — seek emergency care immediately</li>
</ul>
<h2>Risk Factors for Kenyans</h2>
<ul>
<li><strong>High salt intake</strong> — from processed foods, stock cubes, and roadside snacks</li>
<li><strong>Low potassium</strong> — not eating enough fruits and vegetables</li>
<li><strong>Physical inactivity</strong> — sedentary urban lifestyles</li>
<li><strong>Stress</strong> — work pressure and urban living</li>
<li><strong>Alcohol and smoking</strong></li>
</ul>
<h2>How to Manage Blood Pressure</h2>
<h3>1. Reduce Salt</h3>
<p>Aim for less than <strong>1 teaspoon of salt per day</strong>. Avoid adding salt to food at the table, limit processed meats, and use herbs and spices for flavor instead.</p>
<h3>2. Eat More Potassium-Rich Foods</h3>
<p>Bananas, sweet potatoes, avocados, spinach, and oranges are excellent sources of potassium, which helps balance sodium levels.</p>
<h3>3. Maintain a Healthy Weight</h3>
<p>Losing just <strong>5-10% of your body weight</strong> can significantly lower your blood pressure.</p>
<h3>4. Exercise Regularly</h3>
<p><strong>30 minutes of walking daily</strong> can reduce systolic pressure by 4-9 mmHg. No gym membership needed — just walk!</p>
<h3>5. Limit Alcohol and Quit Smoking</h3>
<p>Men should have no more than <strong>2 drinks per day</strong>, women no more than 1. Smoking damages artery walls and raises pressure.</p>
<h2>Monitoring at Home</h2>
<p>We recommend every household own a <strong>digital blood pressure monitor</strong>. Measure at the same time each day, after sitting quietly for 5 minutes. Keep a log to share with your doctor.</p>
<p class="text-sm text-muted-foreground mt-6"><em>Afya Pharmacy stocks validated blood pressure monitors from Omron and Beurer. Our pharmacists can show you how to use them correctly.</em></p>`,
  },
  'cold-vs-flu-know-the-difference': {
    title: 'Cold vs Flu: Know the Difference',
    date: '2025-05-28', category: 'Cold & Flu',
    excerpt: 'Learn to distinguish between common cold and influenza symptoms for proper treatment and faster recovery.',
    content: `<p>Every cold and flu season, many Kenyans confuse the common cold with influenza. While they share some symptoms, they are caused by different viruses and require different approaches to treatment. Here's how to tell them apart.</p>
<h2>Quick Comparison: Cold vs Flu</h2>
<table class="w-full text-sm border-collapse border"><thead><tr class="bg-muted"><th class="border p-2 text-left">Symptom</th><th class="border p-2 text-left">Cold</th><th class="border p-2 text-left">Flu</th></tr></thead><tbody>
<tr><td class="border p-2"><strong>Onset</strong></td><td class="border p-2">Gradual (days)</td><td class="border p-2">Sudden (hours)</td></tr>
<tr><td class="border p-2"><strong>Fever</strong></td><td class="border p-2">Rare</td><td class="border p-2">Common, 38°C+</td></tr>
<tr><td class="border p-2"><strong>Body aches</strong></td><td class="border p-2">Mild</td><td class="border p-2">Severe</td></tr>
<tr><td class="border p-2"><strong>Fatigue</strong></td><td class="border p-2">Mild</td><td class="border p-2">Extreme (weeks)</td></tr>
<tr><td class="border p-2"><strong>Runny nose</strong></td><td class="border p-2">Common</td><td class="border p-2">Sometimes</td></tr>
<tr><td class="border p-2"><strong>Sore throat</strong></td><td class="border p-2">Common</td><td class="border p-2">Sometimes</td></tr>
<tr><td class="border p-2"><strong>Cough</strong></td><td class="border p-2">Mild to moderate</td><td class="border p-2">Common, can be severe</td></tr>
<tr><td class="border p-2"><strong>Headache</strong></td><td class="border p-2">Rare</td><td class="border p-2">Common</td></tr>
</tbody></table>
<h2>When to See a Doctor</h2>
<ul>
<li>Fever above <strong>38.5°C</strong> lasting more than 3 days</li>
<li><strong>Difficulty breathing</strong> or chest pain</li>
<li>Severe headache with stiff neck</li>
<li>Symptoms improve then suddenly worsen</li>
<li>You have a <strong>chronic condition</strong> like asthma, diabetes, or heart disease</li>
</ul>
<h2>Treatment at Home</h2>
<h3>For Colds:</h3>
<ul>
<li>Rest and <strong>hydrate</strong> with warm water, herbal teas, and fresh juices</li>
<li><strong>Honey and lemon</strong> in warm water soothes sore throats</li>
<li><strong>Saline nasal sprays</strong> or steam inhalation for congestion</li>
<li>Over-the-counter <strong>pain relievers</strong> like paracetamol for discomfort</li>
</ul>
<h3>For Flu:</h3>
<ul>
<li><strong>Rest is essential</strong> — your body needs energy to fight the virus</li>
<li>Stay home from work or school to avoid spreading it</li>
<li>Take <strong>paracetamol or ibuprofen</strong> for fever and body aches</li>
<li><strong>Antiviral medications</strong> (like oseltamivir) are most effective within 48 hours — see a doctor</li>
</ul>
<h2>Prevention</h2>
<ul>
<li><strong>Annual flu vaccine</strong> is available at Afya Pharmacy — recommended for everyone, especially those over 65, pregnant women, and people with chronic conditions</li>
<li>Wash hands frequently</li>
<li>Avoid close contact with sick people</li>
<li>Boost your immune system with vitamin C and zinc</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>Afya Pharmacy offers flu vaccinations, cold and flu medications, and immune support supplements. Walk into any branch today.</em></p>`,
  },
  'prenatal-vitamins-essential-nutrients-for-pregnancy': {
    title: 'Prenatal Vitamins: Essential Nutrients for Pregnancy',
    date: '2025-05-20', category: 'Maternal Health',
    excerpt: 'Complete guide to essential vitamins and minerals needed during pregnancy for mother and baby health.',
    content: `<p>Pregnancy is a time of incredible change, and your nutritional needs increase significantly. Taking the right prenatal vitamins ensures both you and your baby get the essential nutrients needed for healthy development. Here's what every expectant mother in Kenya should know.</p>
<h2>Why Prenatal Vitamins Matter</h2>
<p>Even with a balanced diet, it can be challenging to get all the nutrients you need during pregnancy. Prenatal supplements fill nutritional gaps and support:</p>
<ul>
<li>Baby's <strong>brain and spinal cord development</strong></li>
<li><strong>Placenta formation</strong> and healthy blood supply</li>
<li><strong>Bone development</strong> and growth</li>
<li>Prevention of <strong>birth defects</strong></li>
<li><strong>Mother's energy levels</strong> and immune function</li>
</ul>
<h2>Key Nutrients for Pregnancy</h2>
<h3>1. Folic Acid (400-800 mcg daily)</h3>
<p><strong>Essential before and during early pregnancy.</strong> Folic acid prevents neural tube defects (spina bifida). Start taking it at least <strong>3 months before conception</strong> and continue through the first trimester. Leafy greens, beans, and fortified cereals are good food sources.</p>
<h3>2. Iron (27 mg daily)</h3>
<p>Your blood volume increases by <strong>50%</strong> during pregnancy. Iron prevents anaemia, which causes fatigue, weakness, and complications during delivery. Red meat, spinach, lentils, and iron-fortified foods help. Take iron with <strong>vitamin C</strong> (like a glass of orange juice) to improve absorption.</p>
<h3>3. Calcium (1000-1300 mg daily)</h3>
<p>Calcium builds your baby's bones and teeth. If you don't get enough, your body will leach calcium from your own bones — putting you at risk for osteoporosis later in life. Sources: milk, yogurt, fish with bones (omena), and fortified plant milks.</p>
<h3>4. Vitamin D (600-800 IU daily)</h3>
<p>Vitamin D helps your body absorb calcium and supports immune function. Sunlight is the best source, but many women in Kenya are still deficient. Supplements are recommended, especially if you have darker skin or cover your skin outdoors.</p>
<h3>5. Omega-3 DHA (200-300 mg daily)</h3>
<p>DHA is crucial for your baby's <strong>brain and eye development</strong>. Fish like salmon, sardines, and mackerel are rich sources. Many prenatal vitamins now include DHA, or you can take a separate supplement.</p>
<h3>6. Iodine (220 mcg daily)</h3>
<p>Iodine supports your baby's <strong>thyroid function and brain development</strong>. Use iodized salt in cooking and eat seaweed or fish occasionally.</p>
<h2>Kenyan-Friendly Prenatal Diet Tips</h2>
<ul>
<li>Eat <strong>small, frequent meals</strong> to manage morning sickness</li>
<li>Include <strong>protein at every meal</strong> — eggs, fish, chicken, beans, nuts</li>
<li>Snack on <strong>fresh fruits</strong> like mangoes, oranges, and bananas</li>
<li>Drink plenty of <strong>clean water</strong> — at least 2 litres daily</li>
<li>Avoid <strong>raw or undercooked foods</strong>, unpasteurized dairy, and excess caffeine</li>
</ul>
<h2>When to Start and Stop</h2>
<p>Start taking prenatal vitamins <strong>as soon as you plan to conceive</strong> and continue throughout pregnancy and <strong>while breastfeeding</strong>. Your doctor may recommend specific supplements based on your individual needs.</p>
<p class="text-sm text-muted-foreground mt-6"><em>Afya Pharmacy stocks a wide range of prenatal vitamins from trusted brands. Visit us for personalized advice from our pharmacists.</em></p>`,
  },
  'first-aid-kit-essentials-for-kenyan-homes': {
    title: 'First Aid Kit Essentials for Kenyan Homes',
    date: '2025-05-15', category: 'First Aid',
    excerpt: 'What every Kenyan home should have in their first aid kit for emergencies, with items available at your local pharmacy.',
    content: `<p>Emergencies happen when you least expect them. Having a well-stocked first aid kit at home can make the difference between a minor incident and a serious medical situation. Here's what every Kenyan household should keep in their first aid kit.</p>
<h2>Choosing the Right Container</h2>
<p>Use a <strong>clean, waterproof, clearly labelled container</strong> — a plastic box with a secure lid works perfectly. Keep it in a cool, dry place away from children but easily accessible to adults. Check it every <strong>3 months</strong> and replace expired items.</p>
<h2>Essential Items</h2>
<h3>Wound Care</h3>
<ul>
<li><strong>Sterile gauze pads</strong> (various sizes) for cleaning and covering wounds</li>
<li><strong>Adhesive bandages/plasters</strong> (assorted sizes) for minor cuts and blisters</li>
<li><strong>Elastic bandage</strong> for sprains and compression</li>
<li><strong>Triangular bandage</strong> for slings or securing splints</li>
<li><strong>Medical tape</strong> to secure gauze in place</li>
<li><strong>Antiseptic solution</strong> (hydrogen peroxide or iodine-based) for cleaning wounds</li>
<li><strong>Antibiotic ointment</strong> (like Bacitracin or Betadine) to prevent infection</li>
</ul>
<h3>Tools and Equipment</h3>
<ul>
<li><strong>Sharp scissors</strong> for cutting tape and bandages</li>
<li><strong>Tweezers</strong> for removing splinters, glass, or ticks</li>
<li><strong>Digital thermometer</strong> — essential for checking fevers</li>
<li><strong>Disposable gloves</strong> (latex-free) for hygiene when treating wounds</li>
<li><strong>CPR face shield</strong> for emergency resuscitation</li>
<li><strong>Instant ice pack</strong> (squeeze to activate) for swelling and sprains</li>
</ul>
<h3>Medications</h3>
<ul>
<li><strong>Pain relievers:</strong> Paracetamol and ibuprofen for headaches, fevers, body aches</li>
<li><strong>Antihistamines:</strong> For allergic reactions, insect bites, and hay fever</li>
<li><strong>Oral rehydration salts (ORS):</strong> Essential for dehydration from diarrhoea or vomiting</li>
<li><strong>Antacids:</strong> For indigestion and heartburn</li>
<li><strong>Activated charcoal:</strong> For poisoning (use only on medical advice)</li>
</ul>
<h3>Additional Supplies</h3>
<ul>
<li><strong>Petroleum jelly</strong> for chapped lips and skin protection</li>
<li><strong>Calamine lotion</strong> for insect bites and rashes</li>
<li><strong>Antiseptic wipes</strong> for quick cleaning</li>
<li><strong>Cotton wool</strong> and <strong>cotton buds</strong></li>
<li><strong>Flashlight with extra batteries</strong> — power outages are common</li>
<li><strong>Emergency blanket</strong> (space blanket) for shock or cold</li>
<li><strong>Notepad and pen</strong> for recording emergency information</li>
</ul>
<h2>What to Do in Common Emergencies</h2>
<h3>Cuts and Scrapes</h3>
<ol>
<li>Clean the wound with clean water and antiseptic</li>
<li>Apply antibiotic ointment</li>
<li>Cover with sterile gauze or bandage</li>
<li>Change dressing daily or if it becomes wet or dirty</li>
</ol>
<h3>Burns</h3>
<ol>
<li>Cool the burn under <strong>cool (not cold) running water</strong> for 10-15 minutes</li>
<li>Cover loosely with a sterile non-stick dressing</li>
<li>Do NOT apply butter, toothpaste, or ice</li>
<li>Seek medical help for large or deep burns</li>
</ol>
<h3>Sprains and Strains</h3>
<p>Follow the <strong>RICE</strong> method: <strong>R</strong>est, <strong>I</strong>ce (ice pack wrapped in cloth for 15-20 minutes), <strong>C</strong>ompression (elastic bandage), <strong>E</strong>levation (keep the injured area raised).</p>
<h2>Emergency Contacts in Kenya</h2>
<ul>
<li><strong>Emergency Services:</strong> 999 or 112</li>
<li><strong>Afya Pharmacy:</strong> +254 700 123 456 (WhatsApp for health advice)</li>
<li><strong>Poison Information Centre:</strong> 0722 206 891</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>Visit Afya Pharmacy to build your first aid kit. We have all the essentials and our pharmacists can advise you on what you need for your family.</em></p>`,
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data, isLoading } = useQuery<{ post: any }>({
    queryKey: ['blog', 'post', slug],
    queryFn: () => fetch(`/api/blog/${slug}`).then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); }),
  });

  const category = data?.post?.category || fallbackPosts[slug]?.category;
  const { data: relatedProducts } = useQuery<{ products: any[] }>({
    queryKey: ['blog', 'related', category],
    queryFn: () => fetch(`/api/products?search=${encodeURIComponent(category || '')}&limit=4&inStockOnly=true`).then(r => r.json()),
    enabled: !!category,
  });

  const post = data?.post || fallbackPosts[slug];

  useEffect(() => {
    if (post) document.title = `${post.title} | Afya Pharmacy Blog`;
  }, [post?.title]);

  if (!isLoading && !post) notFound();

  if (isLoading) return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 bg-muted rounded" />
        <div className="h-8 w-3/4 bg-muted rounded" />
        <div className="h-32 bg-muted rounded" />
      </div>
    </div>
  );

  if (!post) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        <article>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            {post.category && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">{post.category}</span>
            )}
            {post.createdAt && (
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.createdAt).toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">{post.title}</h1>
          <div className="prose prose-sm max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: post.content }} />

          {relatedProducts?.products && relatedProducts.products.length > 0 && (
            <div className="mt-10 pt-8 border-t">
              <h2 className="text-lg font-bold mb-4">Related Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {relatedProducts.products.slice(0, 4).map((product: any) => (
                  <Link key={product.id} href={`/product/${product.slug}`} className="group rounded-lg border bg-card p-3 hover:shadow-md transition-shadow">
                    <div className="aspect-square rounded-md overflow-hidden bg-muted mb-2">
                      <img src={(product.images || '').split(',')[0]?.trim() || product.image || '/placeholder.svg'} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-xs font-medium line-clamp-2 leading-tight group-hover:text-primary transition-colors">{product.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">KSh {Number(product.price).toLocaleString()}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
        <BlogSidebar />
      </div>
    </div>
  );
}
