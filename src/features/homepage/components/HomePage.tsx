import { HeroSection } from './HeroSection'
import { TrustStrip } from './TrustStrip'
import { AboutStatement } from './AboutStatement'
import { ProductCatalogue } from './ProductCatalogue'
import { GlobalNetworkSection } from './GlobalNetworkSection'
import { CertificationsSection } from './CertificationsSection'
import { SupplyChainSection } from './SupplyChainSection'

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <AboutStatement />
      <ProductCatalogue />
      <GlobalNetworkSection />
      <CertificationsSection />
      <SupplyChainSection />
    </>
  )
}

