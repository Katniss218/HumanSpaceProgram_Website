import React from 'react';
import { Container } from '../components/ui/Container';
import { PageHeader, BodyText } from '../components/ui/Typography';
import { Card } from '../components/ui/Card';
import { SectionDivider } from '../components/ui/SectionDivider';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Privacy Policy"
        subtitle="Data? What data."
      />
      <Container className="max-w-4xl pb-24 relative z-10">
        <Card>
          <div className="space-y-8">
            <section>
              <SectionDivider title="Data Collection" />
              <BodyText>
                Human Space Program (HSP) is a community-driven project. We do not collect, store, or process any personal data from our users. 
                The game itself runs locally on your machine and does not transmit personal information to our servers.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="Third-Party Services" />
              <BodyText>
                Our website is hosted on modern cloud infrastructure. While we do not collect data, the hosting provider may collect standard server logs (IP addresses, browser types) for security and operational purposes. 
                We do not use any tracking cookies, analytics, or advertising scripts.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="Game Telemetry" />
              <BodyText>
                Currently, HSP does not include any telemetry or crash reporting that sends data to us. If we implement such features in the future, they will be strictly opt-in.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="Contact" />
              <BodyText>
                If you have any questions about this policy, please reach out to us on our Discord or GitHub.
              </BodyText>
            </section>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Privacy;
