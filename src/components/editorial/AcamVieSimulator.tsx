'use client';

import { useMemo, useState } from 'react';
import { Calculator, ExternalLink, RotateCcw, ShieldCheck, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

type Category = 'Épargne pure' | 'Mixte' | 'Placement' | 'Prévoyance';

interface ProductSpec {
  id: string;
  name: string;
  category: Category;
  mode: 'monthly' | 'single' | 'retirement' | 'protection';
  minPrime: number;
  maxPrime: number;
  defaultPrime: number;
  minYears: number;
  maxYears: number;
  defaultYears: number;
  yieldRate: number; // annual %
  deathBenefitRatio?: number;
  description: { fr: string; en: string };
}

const PRODUCTS: ProductSpec[] = [
  {
    id: 'epargne-education',
    name: 'Epargne Education',
    category: 'Mixte',
    mode: 'monthly',
    minPrime: 20000,
    maxPrime: 100000000,
    defaultPrime: 50000,
    minYears: 9,
    maxYears: 22,
    defaultYears: 12,
    yieldRate: 3.5,
    deathBenefitRatio: 10,
    description: {
      fr: 'Constituez un capital garanti pour financer les études supérieures de vos enfants.',
      en: 'Build guaranteed savings to fund your children’s higher education.',
    },
  },
  {
    id: 'cap-epargne',
    name: 'Cap Epargne',
    category: 'Épargne pure',
    mode: 'monthly',
    minPrime: 5000,
    maxPrime: 1000000000,
    defaultPrime: 25000,
    minYears: 9,
    maxYears: 35,
    defaultYears: 10,
    yieldRate: 3.5,
    description: {
      fr: 'Épargne progressive accessible dès 5 000 FCFA/mois pour concrétiser vos projets.',
      en: 'Flexible monthly savings starting from 5,000 FCFA/month to achieve your goals.',
    },
  },
  {
    id: 'epargne-famille',
    name: 'Epargne Famille',
    category: 'Épargne pure',
    mode: 'monthly',
    minPrime: 10000,
    maxPrime: 100000000,
    defaultPrime: 30000,
    minYears: 9,
    maxYears: 30,
    defaultYears: 12,
    yieldRate: 3.5,
    description: {
      fr: 'Sécurisez l’avenir financier de votre famille grâce à une épargne régulière valorisée.',
      en: 'Secure your family’s financial future with regular compounded savings.',
    },
  },
  {
    id: 'epargne-omega',
    name: 'Epargne Oméga',
    category: 'Mixte',
    mode: 'monthly',
    minPrime: 15000,
    maxPrime: 100000000,
    defaultPrime: 40000,
    minYears: 9,
    maxYears: 25,
    defaultYears: 10,
    yieldRate: 3.5,
    deathBenefitRatio: 12,
    description: {
      fr: 'Allie constitution d’épargne et protection capital décès pour vos proches.',
      en: 'Combines long-term savings with life protection coverage for loved ones.',
    },
  },
  {
    id: 'epargne-retraite',
    name: 'Epargne Retraite',
    category: 'Mixte',
    mode: 'retirement',
    minPrime: 10000,
    maxPrime: 100000000,
    defaultPrime: 50000,
    minYears: 6,
    maxYears: 39,
    defaultYears: 20,
    yieldRate: 3.5,
    deathBenefitRatio: 12,
    description: {
      fr: 'Préparez sereinement votre retraite avec un capital ou une rente complémentaire.',
      en: 'Prepare for retirement with a guaranteed capital or supplementary annuity.',
    },
  },
  {
    id: 'horizon-placement-45',
    name: 'Horizon Placement+ 4,5%',
    category: 'Placement',
    mode: 'single',
    minPrime: 250000,
    maxPrime: 1999999,
    defaultPrime: 1000000,
    minYears: 6,
    maxYears: 49,
    defaultYears: 8,
    yieldRate: 4.5,
    description: {
      fr: 'Placement à prime unique bénéficiant d’un taux de rendement annuel attractif de 4,5 %.',
      en: 'Single-premium investment plan yielding an attractive 4.5% annual rate.',
    },
  },
  {
    id: 'horizon-placement-525',
    name: 'Horizon Placement+ 5,25%',
    category: 'Placement',
    mode: 'single',
    minPrime: 2000000,
    maxPrime: 9999999,
    defaultPrime: 3000000,
    minYears: 6,
    maxYears: 49,
    defaultYears: 10,
    yieldRate: 5.25,
    description: {
      fr: 'Faites fructifier votre capital moyen terme avec une revalorisation annuelle de 5,25 %.',
      en: 'Grow medium-term capital with a 5.25% annual return.',
    },
  },
  {
    id: 'horizon-placement-6',
    name: 'Horizon Placement+ 6%',
    category: 'Placement',
    mode: 'single',
    minPrime: 10000000,
    maxPrime: 500000000,
    defaultPrime: 15000000,
    minYears: 6,
    maxYears: 49,
    defaultYears: 10,
    yieldRate: 6.0,
    description: {
      fr: 'Solution patrimoniale premium à rendement privilégié de 6 % l’an.',
      en: 'Premium wealth investment solution offering 6% annual yield.',
    },
  },
  {
    id: 'omega-famille',
    name: 'OMEGA Famille',
    category: 'Prévoyance',
    mode: 'protection',
    minPrime: 100000,
    maxPrime: 1000000,
    defaultPrime: 500000,
    minYears: 1,
    maxYears: 1,
    defaultYears: 1,
    yieldRate: 0,
    description: {
      fr: 'Protection prévoyance couvrant de 3 à 11 co-assurés avec capital garanti immédiat.',
      en: 'Family life protection covering 3 to 11 co-insured members with immediate capital.',
    },
  },
];

const CATEGORIES: Category[] = ['Épargne pure', 'Mixte', 'Placement', 'Prévoyance'];

function formatFcfa(n: number): string {
  return `${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
}

export default function AcamVieSimulator() {
  const { lang } = useLanguage();
  const [productId, setProductId] = useState<string>(PRODUCTS[0].id);
  const [prime, setPrime] = useState<number>(PRODUCTS[0].defaultPrime);
  const [years, setYears] = useState<number>(PRODUCTS[0].defaultYears);
  const [age, setAge] = useState<number>(35);
  const [coInsured, setCoInsured] = useState<number>(4);

  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const handleProductChange = (newId: string) => {
    const next = PRODUCTS.find((p) => p.id === newId) || PRODUCTS[0];
    setProductId(next.id);
    setPrime(next.defaultPrime);
    setYears(next.defaultYears);
  };

  const handleReset = () => {
    setPrime(product.defaultPrime);
    setYears(product.defaultYears);
    setAge(35);
    setCoInsured(4);
  };

  const result = useMemo(() => {
    const clampedPrime = Math.max(product.minPrime, Math.min(product.maxPrime, prime || product.minPrime));
    const effectiveYears =
      product.mode === 'retirement'
        ? Math.max(6, Math.min(39, 60 - Math.max(21, Math.min(59, age))))
        : Math.max(product.minYears, Math.min(product.maxYears, years || product.minYears));

    const maturityDate = new Date();
    maturityDate.setFullYear(maturityDate.getFullYear() + effectiveYears);
    const maturityStr = maturityDate.toLocaleDateString('fr-FR');

    if (product.mode === 'protection') {
      const members = Math.max(3, Math.min(11, coInsured));
      const annualCotisation = Math.round(clampedPrime * 0.018 * (1 + (members - 3) * 0.14));
      return {
        effectiveYears: 1,
        maturityStr,
        totalGross: annualCotisation,
        surrenderValue: clampedPrime,
        revaluation: 0,
        deathBenefit: clampedPrime,
        rows: [
          {
            year: 1,
            grossCumul: annualCotisation,
            netCumul: Math.round(annualCotisation * 0.92),
            mathReserve: clampedPrime,
            surrender: clampedPrime,
          },
        ],
      };
    }

    const r = product.yieldRate / 100;
    const feeRate = product.category === 'Mixte' ? 0.0833 : product.mode === 'single' ? 0.03 : 0.04;
    const rows = [];
    let balance = 0;
    let grossCumul = 0;
    let netCumul = 0;

    for (let y = 1; y <= effectiveYears; y++) {
      if (product.mode === 'single') {
        if (y === 1) {
          grossCumul = clampedPrime;
          netCumul = Math.round(clampedPrime * (1 - feeRate));
          balance = netCumul * (1 + r);
        } else {
          balance = balance * (1 + r);
        }
      } else {
        const annualGross = clampedPrime * 12;
        const annualNet = annualGross * (1 - feeRate);
        grossCumul += annualGross;
        netCumul += annualNet;
        balance = (balance + annualNet) * (1 + r);
      }

      const surrenderFactor = y < 2 ? 0.85 : y < effectiveYears ? 0.96 : 1;
      rows.push({
        year: y,
        grossCumul: Math.round(grossCumul),
        netCumul: Math.round(netCumul),
        mathReserve: Math.round(balance),
        surrender: Math.round(balance * surrenderFactor),
      });
    }

    const last = rows[rows.length - 1];
    const deathBenefit = product.deathBenefitRatio
      ? clampedPrime * product.deathBenefitRatio
      : last.surrender;

    return {
      effectiveYears,
      maturityStr,
      totalGross: last.grossCumul,
      surrenderValue: last.surrender,
      revaluation: Math.max(0, last.surrender - last.netCumul),
      deathBenefit,
      rows,
    };
  }, [product, prime, years, age, coInsured]);

  return (
    <div
      style={{
        borderRadius: '26px',
        border: '1px solid #DDE5DA',
        background: '#FFFFFF',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(22, 58, 31, 0.08)',
        marginBottom: '3rem',
      }}
    >
      {/* Top ACAM Vie Brand Strip */}
      <div
        style={{
          background: '#25532A',
          color: '#FFFFFF',
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Calculator size={18} />
          <span style={{ fontWeight: 700, fontSize: '0.92rem', letterSpacing: '-0.01em' }}>
            {lang === 'fr'
              ? 'Démo Interactive — Simulateur de Produits ACAM Vie'
              : 'Interactive Demo — ACAM Vie Product Simulator'}
          </span>
        </div>
        <a
          href="https://acamvie-com.karbura.com/fr/cameroun/devis"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '6px 13px',
            borderRadius: '9999px',
            background: '#FFFFFF',
            color: '#1E4D2B',
            fontSize: '0.76rem',
            fontWeight: 700,
          }}
        >
          <span>{lang === 'fr' ? 'Ouvrir sur ACAM Vie' : 'Open on ACAM Vie'}</span>
          <ExternalLink size={13} />
        </a>
      </div>

      {/* Main 2-Column Simulator Grid */}
      <div className="acam-sim-grid">
        {/* LEFT: Parameters */}
        <div
          style={{
            padding: '1.5rem',
            borderRight: '1px solid #E5ECE2',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#1C2B20', fontSize: '0.95rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#25532A' }} />
              <span>{lang === 'fr' ? 'Paramètres du projet' : 'Simulation parameters'}</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#D92B2B',
              }}
            >
              <RotateCcw size={13} />
              <span>{lang === 'fr' ? 'Réinitialiser' : 'Reset'}</span>
            </button>
          </div>

          {/* Step 1: Product selector */}
          <div>
            <label
              htmlFor="acam-product"
              style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: '#1C2B20', marginBottom: '0.5rem' }}
            >
              <span style={{ width: 20, height: 20, borderRadius: '50%', background: '#25532A', color: '#fff', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                1
              </span>
              <span>{lang === 'fr' ? 'Quelle solution du catalogue ?' : 'Select a product'}</span>
            </label>

            <select
              id="acam-product"
              value={productId}
              onChange={(e) => handleProductChange(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1px solid #CFD9CB',
                background: '#FFFFFF',
                color: '#1C2B20',
                fontSize: '0.88rem',
                fontWeight: 600,
                outline: 'none',
              }}
            >
              {CATEGORIES.map((cat) => (
                <optgroup key={cat} label={cat}>
                  {PRODUCTS.filter((p) => p.category === cat).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div
              style={{
                marginTop: '0.7rem',
                padding: '0.75rem 0.9rem',
                borderRadius: '12px',
                background: '#F4F8F2',
                border: '1px solid #E1EADC',
                fontSize: '0.75rem',
                color: '#46574B',
                lineHeight: 1.45,
              }}
            >
              <div style={{ fontWeight: 700, color: '#25532A', marginBottom: '0.2rem' }}>
                {lang === 'fr' ? 'Paramètres du produit' : 'Product rules'}
              </div>
              <div>{product.description[lang]}</div>
              <div style={{ marginTop: '0.35rem', color: '#1C2B20', fontWeight: 600 }}>
                {formatFcfa(product.minPrime)} – {formatFcfa(product.maxPrime)} · {product.minYears}–{product.maxYears}{' '}
                {lang === 'fr' ? 'ans' : 'yrs'}
              </div>
            </div>
          </div>

          {/* Step 2: Numeric inputs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: '#1C2B20' }}>
              <span style={{ width: 20, height: 20, borderRadius: '50%', background: '#25532A', color: '#fff', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                2
              </span>
              <span>{lang === 'fr' ? 'Vos paramètres' : 'Your inputs'}</span>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, color: '#46574B', marginBottom: '0.35rem' }}>
                <span>
                  {product.mode === 'single'
                    ? lang === 'fr' ? 'Prime unique (FCFA)' : 'Single deposit (FCFA)'
                    : product.mode === 'protection'
                      ? lang === 'fr' ? 'Capital garanti (FCFA)' : 'Guaranteed capital (FCFA)'
                      : lang === 'fr' ? 'Prime mensuelle (FCFA)' : 'Monthly premium (FCFA)'}
                </span>
                <span style={{ color: '#25532A', fontWeight: 700 }}>{formatFcfa(prime)}</span>
              </div>
              <input
                type="number"
                min={product.minPrime}
                max={product.maxPrime}
                step={product.mode === 'single' ? 100000 : 5000}
                value={prime}
                onChange={(e) => setPrime(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: '1px solid #CFD9CB',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#1C2B20',
                }}
              />
            </div>

            {product.mode === 'retirement' ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, color: '#46574B', marginBottom: '0.35rem' }}>
                  <span>{lang === 'fr' ? 'Âge du souscripteur' : 'Subscriber age'}</span>
                  <span style={{ color: '#25532A', fontWeight: 700 }}>{age} ans</span>
                </div>
                <input
                  type="range"
                  min={21}
                  max={54}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#25532A' }}
                />
              </div>
            ) : product.mode === 'protection' ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, color: '#46574B', marginBottom: '0.35rem' }}>
                  <span>{lang === 'fr' ? 'Nombre de co-assurés' : 'Co-insured members'}</span>
                  <span style={{ color: '#25532A', fontWeight: 700 }}>{coInsured}</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={11}
                  value={coInsured}
                  onChange={(e) => setCoInsured(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#25532A' }}
                />
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, color: '#46574B', marginBottom: '0.35rem' }}>
                  <span>{lang === 'fr' ? 'Durée du contrat' : 'Contract duration'}</span>
                  <span style={{ color: '#25532A', fontWeight: 700 }}>
                    {years} {lang === 'fr' ? 'ans' : 'years'}
                  </span>
                </div>
                <input
                  type="range"
                  min={product.minYears}
                  max={Math.min(product.maxYears, 30)}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#25532A' }}
                />
              </div>
            )}

            <p style={{ fontSize: '0.7rem', color: '#6E7C72', lineHeight: 1.4 }}>
              {lang === 'fr'
                ? 'Simulation indicative exécutée en temps réel dans votre navigateur.'
                : 'Indicative simulation computed in real time inside your browser.'}
            </p>
          </div>
        </div>

        {/* RIGHT: Live Results */}
        <div style={{ padding: '1.5rem', background: '#FAFDF9', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                borderRadius: '9999px',
                background: '#EAF2E8',
                color: '#25532A',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              {lang === 'fr' ? 'RÉSULTAT DE VOTRE SIMULATION' : 'LIVE SIMULATION RESULT'}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
                fontWeight: 800,
                color: '#1E4D2B',
                marginTop: '0.4rem',
                letterSpacing: '-0.025em',
              }}
            >
              {product.name}
            </h3>
          </div>

          {/* Meta badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem' }}>
            {[
              { lbl: lang === 'fr' ? 'Catégorie' : 'Category', val: product.category },
              { lbl: lang === 'fr' ? 'Durée' : 'Duration', val: `${result.effectiveYears} ${lang === 'fr' ? 'ans' : 'yrs'}` },
              { lbl: lang === 'fr' ? 'Échéance' : 'Maturity', val: result.maturityStr },
            ].map((b) => (
              <div
                key={b.lbl}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E3EBE0',
                  borderRadius: '12px',
                  padding: '0.65rem 0.8rem',
                }}
              >
                <div style={{ fontSize: '0.66rem', color: '#6E7C72' }}>{b.lbl}</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1C2B20', marginTop: 2 }}>{b.val}</div>
              </div>
            ))}
          </div>

          {/* Highlight + Key Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.8rem' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E3EBE0',
                borderRadius: '16px',
                padding: '1rem 1.1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 700, color: '#1C2B20' }}>
                <ShieldCheck size={15} color="#25532A" />
                <span>{lang === 'fr' ? 'Synthèse garantie' : 'Key benefit'}</span>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <div style={{ fontSize: '0.7rem', color: '#6E7C72' }}>
                  {product.category === 'Mixte'
                    ? lang === 'fr' ? 'Rente / Capital garanti décès' : 'Death benefit guarantee'
                    : lang === 'fr' ? 'Capital espéré au terme' : 'Expected maturity capital'}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: '#D92B2B',
                    marginTop: '0.2rem',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {formatFcfa(product.category === 'Mixte' ? result.deathBenefit : result.surrenderValue)}
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E3EBE0',
                borderRadius: '16px',
                padding: '1rem 1.1rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.55rem',
              }}
            >
              <div style={{ background: '#F1F6EF', borderRadius: '10px', padding: '0.55rem 0.65rem' }}>
                <div style={{ fontSize: '0.64rem', color: '#5A655E' }}>
                  {lang === 'fr' ? 'Primes cumulées' : 'Total paid'}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1C2B20', marginTop: 2 }}>
                  {formatFcfa(result.totalGross)}
                </div>
              </div>
              <div style={{ background: '#F1F6EF', borderRadius: '10px', padding: '0.55rem 0.65rem' }}>
                <div style={{ fontSize: '0.64rem', color: '#5A655E' }}>
                  {lang === 'fr' ? 'Valeur au terme' : 'Maturity value'}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1E4D2B', marginTop: 2 }}>
                  {formatFcfa(result.surrenderValue)}
                </div>
              </div>
              <div style={{ background: '#F1F6EF', borderRadius: '10px', padding: '0.55rem 0.65rem' }}>
                <div style={{ fontSize: '0.64rem', color: '#5A655E' }}>
                  {lang === 'fr' ? 'Revalorisation' : 'Gain'}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1E4D2B', marginTop: 2 }}>
                  +{formatFcfa(result.revaluation)}
                </div>
              </div>
              <div style={{ background: '#F1F6EF', borderRadius: '10px', padding: '0.55rem 0.65rem' }}>
                <div style={{ fontSize: '0.64rem', color: '#5A655E' }}>
                  {lang === 'fr' ? 'Taux espéré' : 'Yield rate'}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1C2B20', marginTop: 2 }}>
                  {product.yieldRate > 0 ? `${product.yieldRate.toString().replace('.', ',')} %` : 'Garanti'}
                </div>
              </div>
            </div>
          </div>

          {/* Year-by-year projection table */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E3EBE0',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '0.7rem 1rem',
                borderBottom: '1px solid #E3EBE0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.76rem',
                fontWeight: 700,
                color: '#1C2B20',
              }}
            >
              <TrendingUp size={14} color="#25532A" />
              <span>
                {lang === 'fr'
                  ? 'Évolution des valeurs de rachat et du capital constitué'
                  : 'Year-by-year capital & surrender value projection'}
              </span>
            </div>
            <div style={{ maxHeight: 200, overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem' }}>
                <thead>
                  <tr style={{ background: '#F4F8F2', color: '#46574B', textAlign: 'left' }}>
                    <th style={{ padding: '0.5rem 0.75rem' }}>{lang === 'fr' ? 'Année' : 'Year'}</th>
                    <th style={{ padding: '0.5rem 0.75rem' }}>{lang === 'fr' ? 'Prime brute' : 'Gross paid'}</th>
                    <th style={{ padding: '0.5rem 0.75rem' }}>{lang === 'fr' ? 'Provision' : 'Reserve'}</th>
                    <th style={{ padding: '0.5rem 0.75rem' }}>{lang === 'fr' ? 'Valeur rachat' : 'Surrender'}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row) => (
                    <tr key={row.year} style={{ borderTop: '1px solid #EFF4ED', color: '#1C2B20' }}>
                      <td style={{ padding: '0.45rem 0.75rem', fontWeight: 700 }}>An {row.year}</td>
                      <td style={{ padding: '0.45rem 0.75rem' }}>{formatFcfa(row.grossCumul)}</td>
                      <td style={{ padding: '0.45rem 0.75rem' }}>{formatFcfa(row.mathReserve)}</td>
                      <td style={{ padding: '0.45rem 0.75rem', fontWeight: 700, color: '#1E4D2B' }}>
                        {formatFcfa(row.surrender)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .acam-sim-grid {
          display: grid;
          grid-template-columns: 0.92fr 1.18fr;
        }
        @media (max-width: 860px) {
          .acam-sim-grid {
            grid-template-columns: 1fr;
          }
          .acam-sim-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid #E5ECE2;
          }
        }
      `}</style>
    </div>
  );
}
