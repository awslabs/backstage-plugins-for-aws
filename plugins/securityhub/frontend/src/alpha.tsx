/**
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License").
 * You may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *   http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {
  ApiBlueprint,
  createFrontendPlugin,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/frontend-plugin-api';
import { convertLegacyRouteRef } from '@backstage/core-compat-api';
import { EntityContentBlueprint } from '@backstage/plugin-catalog-react/alpha';
import { AwsSecurityHubApiClient, awsSecurityHubApiRef } from './api';
import { isAwsSecurithHubFindingsAvailable } from './filters';
import { rootRouteRef } from './routes';

const awsSecurityHubApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams({
      api: awsSecurityHubApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: fetchApiRef },
      factory: ({ discoveryApi, fetchApi }) =>
        new AwsSecurityHubApiClient({ discoveryApi, fetchApi }),
    }),
});

const awsSecurityHubEntityContent = EntityContentBlueprint.make({
  params: {
    path: '/security-hub',
    title: 'Security Hub',
    group: 'observability',
    routeRef: convertLegacyRouteRef(rootRouteRef),
    filter: isAwsSecurithHubFindingsAvailable,
    loader: () => import('./components/Router').then(m => <m.Router />),
  },
});

/** @alpha */
export default createFrontendPlugin({
  pluginId: 'aws-securityhub',
  routes: {
    root: convertLegacyRouteRef(rootRouteRef),
  },
  extensions: [awsSecurityHubApi, awsSecurityHubEntityContent],
});
