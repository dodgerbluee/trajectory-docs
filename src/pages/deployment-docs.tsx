import React from 'react';
import {Redirect} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// The app's README linked here until the page was merged into Install.
export default function DeploymentDocs(): React.JSX.Element {
  return <Redirect to={useBaseUrl('/quick-start')} />;
}
