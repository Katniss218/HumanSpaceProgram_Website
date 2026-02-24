import React from 'react';
import { Container } from '../components/ui/Container';
import { PageHeader, BodyText } from '../components/ui/Typography';
import { Card } from '../components/ui/Card';
import { SectionDivider } from '../components/ui/SectionDivider';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Terms of Service"
        subtitle="The legal bits."
      />
      <Container className="max-w-4xl pb-24 relative z-10">
        <Card>
          <div className="space-y-8">
            <section>
              <SectionDivider title="License" />
              <BodyText>
                Human Space Program is primarily licensed under the GNU Affero General Public License v3.0 (AGPLv3). 
                Some specific files or assets may be licensed under different terms (e.g., MIT, CC-BY-SA), which will be clearly indicated in the source repository.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="No Warranty" />
              <BodyText className="italic">
                THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. 
                IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="Community Conduct" />
              <BodyText>
                By participating in our community (Discord, GitHub, etc.), you agree to treat others with respect. Repeated harassment, hate speech, and other toxic behaviors will not be tolerated.
              </BodyText>
            </section>

            <section>
              <SectionDivider title="Modding" />
              <BodyText>
                We encourage modding! However, you are responsible for the mods you create and use. HSP is not responsible for any damage caused by any third-party modifications or third party software.
              </BodyText>
            </section>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Terms;
