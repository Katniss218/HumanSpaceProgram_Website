import React from 'react';
import { Container } from '../components/ui/Container';
import { PageHeader, BodyText } from '../components/ui/Typography';
import { Card } from '../components/ui/Card';
import { SectionDivider } from '../components/ui/SectionDivider';

const Cookies: React.FC = () => {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Cookie Policy"
        subtitle="Chocolate chips not included."
      />
      <Container className="max-w-4xl pb-24 relative z-10">
        <Card>
          <div className="space-y-8">
            <section>
              <SectionDivider title="Our Stance" />
              <BodyText className="text-lg">
                We don't use cookies. At all.
              </BodyText>
              <BodyText className="mt-4">
                The Human Space Program website is designed to be as privacy-respecting as possible. 
                There are no tracking cookies, session cookies, or any other third-party advertising cookies. 
                There are no ads, and we don't track your behavior across the web.
                Cookies may be used for persisting settings, like chosen theme, etc.
              </BodyText>
            </section>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Cookies;
