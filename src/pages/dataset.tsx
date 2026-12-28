import { SkipNavContent, SkipNavLink } from '@chakra-ui/skip-nav';

import Layout from '@/components/layout/Layout';
import ButtonLink from '@/components/links/ButtonLink';
import Seo from '@/components/Seo';
import Viz from '@/components/Viz';


const Dataset: React.FC = () => {
  return (
    <>
      <SkipNavLink>Skip to content</SkipNavLink>

      <Layout>
        <Seo templateTitle='' />

        <main>
          <SkipNavContent />

          <section className='mx-auto grid max-w-screen-xl py-8 font-primary lg:grid-cols-12 lg:gap-8 xl:gap-0'>
            <div className='mx-auto place-self-center px-6 py-2 lg:col-span-9 xl:px-0'>
              <h1 className='relative pb-4 text-4xl font-black sm:text-5xl'>
                About
              </h1>

              <p className='relative pb-5 text-xl font-normal sm:text-2xl'>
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

          <section className='bg-slate-50 pb-16 pt-4'>
            <div className='px-4 sm:px-8'>
              <div className='m-2 mx-auto max-w-screen-xl rounded-lg p-4 text-center'>
                <h1 className='mb-2 text-3xl font-bold tracking-tight sm:text-4xl'>
                  Dataset snapshot
                </h1>
              </div>
              <Viz />
            </div>
          </section>

          <section className='w-full py-16'>
            <div className='mx-auto max-w-screen-xl px-4 sm:px-8'>
              <div className='mb-6 '>
                <h2 className='mb-2 text-center text-3xl font-bold tracking-tight sm:text-4xl'>
                  Explore the data further
                </h2>
                <p className='text-lg text-slate-600'>
                  See where each AI-READI measurement comes from, from wearable sensors
                  to clinical data. All data shown is synthetic and is provided for illustrative purposes only.
                </p>

                <p className='mt-2 text-lg text-slate-600'>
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
