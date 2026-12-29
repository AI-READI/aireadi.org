import { SkipNavContent, SkipNavLink } from '@chakra-ui/skip-nav';
import {
  TbClipboardHeart,
  TbDna2,
  TbEye,
  TbWind,
} from 'react-icons/tb';

import Layout from '@/components/layout/Layout';
import ButtonLink from '@/components/links/ButtonLink';
import Seo from '@/components/Seo';
import Viz from '@/components/Viz';


const stats = [
  { icon: TbEye, value: '61 Million', label: 'Retinal Image Frames' },
  { icon: TbDna2, value: '24 Billion', label: 'Genomic Variant Calls' },
  { icon: TbClipboardHeart, value: '44.8 Million', label: 'Electronic Health Record Data Points' },
  { icon: TbWind, value: '765 Million', label: 'Environmental Readings' },
];

const categories = [
  { name: 'Retinal imaging', hasStat: true },
  { name: 'Whole-genome sequencing', hasStat: true },
  { name: 'Longitudinal electronic health records', hasStat: true },
  { name: 'Home environmental exposures and air quality', hasStat: true },
  { name: 'Indoor light exposure and circadian rhythms', hasStat: false },
  { name: 'Electrocardiograms and cardiovascular health', hasStat: false },
  { name: 'Cognitive function and clinical phenotyping', hasStat: false },
  { name: 'Continuous glucose monitoring', hasStat: false },
  { name: 'Wearable sensor data, physical activity, and sleep', hasStat: false },
];

const Dataset: React.FC = () => {
  return (
    <>
      <SkipNavLink>Skip to content</SkipNavLink>

      <Layout>
        <Seo templateTitle='' />

        <main>
          <SkipNavContent />

          <section className='w-full px-4 py-16 font-primary sm:px-8'>
            <div className='mx-auto max-w-screen-2xl py-2 xl:pr-96'>
              <h1 className='relative pb-4 text-4xl font-black sm:text-5xl'>
                About
              </h1>

              <p className='relative max-w-5xl pb-5 text-xl font-normal sm:text-2xl'>
                The AI-READI dataset is accessible from FAIRhub at fairhub.io.
                The dataset's landing page on FAIRhub contains various
                information about the dataset. Additional details are available
                in the dataset documentation at docs.aireadi.org
              </p>

              <div className='relative flex w-max flex-col space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0'>
                <ButtonLink href='https://fairhub.io/' variant='primary'>
                  Access our data
                </ButtonLink>
                <ButtonLink href='https://docs.aireadi.org' variant='outline'>
                  See our documentation
                </ButtonLink>
              </div>
            </div>
          </section>

          <section className='w-full px-4 py-16 sm:px-8'>
            <div className='mx-auto max-w-screen-2xl'>
              <h2 className='mb-4 text-center text-3xl font-bold tracking-tight sm:text-4xl'>
                Dataset at a glance
              </h2>
              <p className='mx-auto max-w-4xl text-center text-lg text-slate-600'>
                Data were collected from a single cohort spanning the spectrum of type 2
                diabetes.
              </p>

              <div className='mx-auto mt-10 flex max-w-6xl flex-col items-center justify-center gap-10 md:flex-row md:items-stretch md:gap-8 lg:gap-24 xl:gap-40'>
                <div>
                  <p className='mb-3 text-center text-2xl font-bold md:text-left'>
                    {categories.length} Data Categories
                  </p>
                  <ul className='flex flex-wrap justify-center gap-2 md:block md:space-y-1.5'>
                    {categories.map(({ name, hasStat }) => (
                      <li
                        key={name}
                        className={`w-fit rounded px-3 py-1 text-sm md:text-base lg:text-lg ${
                          hasStat
                            ? 'bg-sky-50 font-medium text-sky-700'
                            : 'bg-slate-50 text-slate-600'
                        }`}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='flex flex-col'>
                  <p className='mb-3 text-center text-2xl font-bold'>
                    Highlights from the Data
                  </p>
                  <div className='grid flex-1 grid-cols-2 content-center gap-x-8 gap-y-10'>
                    {stats.map(({ icon: Icon, value, label }) => (
                      <div key={label} className='flex flex-col items-center text-center'>
                        <Icon className='text-4xl text-sky-600 sm:text-5xl lg:text-6xl' />
                        <p className='mt-2 text-xl font-bold sm:text-2xl'>{value}</p>
                        <p className='mt-1 text-sm leading-tight text-slate-600 sm:text-base'>
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className='bg-slate-50 pb-16 py-16'>
            <div className='px-4 sm:px-8'>
              <div className='m-2 mx-auto max-w-screen-xl rounded-lg p-4 text-center'>
                <h1 className='mb-2 text-3xl font-bold tracking-tight sm:text-4xl'>
                  Dataset attributes
                </h1>
              </div>
              <Viz />
            </div>
          </section>

          <section className='w-full px-4 py-16 sm:px-8'>
            <div className='mx-auto max-w-screen-2xl'>
              <div className='mb-6 '>
                <h2 className='mb-8 text-center text-3xl font-bold tracking-tight sm:text-4xl'>
                  Explore the data further
                </h2>
                <p className='text-lg text-center text-slate-600'>
                  See where each AI-READI measurement comes from, from wearable sensors
                  to clinical data. All data shown is synthetic and is provided for illustrative purposes only.
                </p>

                <p className='mt-2 text-lg text-center text-slate-600'>
                  Explore the full visualization at{' '}
                  <a
                    href='https://phenome.aireadi.org/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-sky-600 hover:underline'
                  >
                    phenome.aireadi.org
                  </a>
                  .
                </p>
              </div>

              <iframe
                src='https://phenome.aireadi.org/'
                title='AI-READI Phenome'
                className='h-[800px] w-full rounded-lg border-0 shadow'
                loading='lazy'
                allowFullScreen
              />

              <p className='mt-2 text-right text-sm text-slate-500'>                    Visualization designed by{' '}
                  <a
                    href='https://github.com/billchen0/AI-READI-Phenome'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline hover:text-slate-700'
                  >
                    Bill Chen
                  </a>
                  .
                </p>
            </div>
          </section>

        </main>
      </Layout>
    </>
  );
};

export default Dataset;
