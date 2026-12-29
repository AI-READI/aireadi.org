import { SkipNavContent, SkipNavLink } from '@chakra-ui/skip-nav';
import {
  TbBrain,
  TbBulb,
  TbClipboardHeart,
  TbDeviceWatch,
  TbDna2,
  TbDroplet,
  TbEye,
  TbHeartbeat,
  TbWind,
} from 'react-icons/tb';

import Layout from '@/components/layout/Layout';
import ButtonLink from '@/components/links/ButtonLink';
import Seo from '@/components/Seo';
import Viz from '@/components/Viz';


const categories = [
  { icon: TbEye, name: 'Retinal Imaging', value: '61 Million', label: 'Image Frames' },
  { icon: TbDna2, name: 'Whole-Genome Sequencing', value: '24 Billion', label: 'Genomic Variant Calls' },
  { icon: TbClipboardHeart, name: 'Longitudinal Electronic Health Records', value: '44.8 Million', label: 'EHR Data Points' },
  { icon: TbWind, name: 'Home Environmental Exposures and Air Quality', value: '765 Million', label: 'Home Sensor Readings' },
  { icon: TbDroplet, name: 'Glucose', value: '', label: 'Continuous Monitoring' },
  { icon: TbDeviceWatch, name: 'Wearable Sensor Data', value: '', label: 'Physical Activity and Sleep' },
  { icon: TbHeartbeat, name: 'Electrocardiograms', value: '', label: 'Cardiovascular Health' },
  { icon: TbBulb, name: 'Indoor Light Exposure', value: '', label: 'Circadian Rhythms' },
  { icon: TbBrain, name: 'Cognitive Function', value: '', label: 'Clinical Phenotyping' },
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
            <div className='mx-auto max-w-5xl py-2 text-center'>
              <h1 className='relative pb-4 text-4xl font-black sm:text-5xl'>
                About
              </h1>

              <p className='relative max-w-6xl pb-5 text-xl font-normal sm:text-2xl'>
                The AI-READI dataset is accessible from FAIRhub at fairhub.io.
                The dataset's landing page on FAIRhub contains various
                information about the dataset. Additional details are available
                in the dataset documentation at docs.aireadi.org
              </p>

              <div className='relative mx-auto flex w-max flex-col space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0'>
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

              <div className='mx-auto mt-10 grid max-w-6xl gap-3 lg:grid-cols-[1fr_1.6fr_1fr] lg:gap-x-12'>
                <div className='grid grid-cols-2 gap-3 lg:order-2'>
                  {categories.slice(0, 4).map(({ icon: Icon, name, value, label }) => (
                    <div
                      key={name}
                      className='flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm'
                    >
                      <Icon className='text-4xl text-sky-600 sm:text-5xl' />
                      <p className='mt-2 font-medium text-sky-700 lg:hidden'>{name}</p>
                      <p className='mt-2 text-xl font-bold sm:text-2xl'>{value}</p>
                      <p className='text-sm text-slate-600 sm:text-base'>{label}</p>
                    </div>
                  ))}
                </div>

                {[
                  { ids: [0, 4, 5, 6, 2], order: 'lg:order-1', line: 'left-full' },
                  { ids: [1, 7, 8, 3], order: 'lg:order-3', line: 'right-full' },
                ].map(({ ids, order, line }) => (
                  <div key={order} className={`flex flex-col justify-between gap-3 ${order}`}>
                    {ids
                      .map((id) => categories[id])
                      .map(({ name, value, label }) => (
                        <div
                          key={name}
                          className={`relative rounded px-4 py-3 text-center ${
                            value ? 'hidden bg-sky-50 lg:block' : 'bg-slate-50'
                          }`}
                        >
                          <p className={`font-medium ${value ? 'text-sky-700' : 'text-slate-700'}`}>
                            {name}
                          </p>
                          {!value && <p className='text-sm text-slate-600'>{label}</p>}
                          {value && (
                            <span className={`absolute top-1/2 h-0.5 w-12 bg-sky-300 ${line}`} />
                          )}
                        </div>
                      ))}
                  </div>
                ))}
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
