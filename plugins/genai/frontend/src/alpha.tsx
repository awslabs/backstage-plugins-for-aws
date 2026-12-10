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
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import { convertLegacyRouteRef } from '@backstage/core-compat-api';
import { AgentApiClient, agentApiRef } from './api';
import { rootRouteRef } from './routes';

const agentApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams({
      api: agentApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: fetchApiRef },
      factory: ({ discoveryApi, fetchApi }) =>
        new AgentApiClient({ discoveryApi, fetchApi }),
    }),
});

const agentChatPage = PageBlueprint.make({
  params: {
    path: '/assistant/:agentName',
    // AgentPage renders its own Page and Header.
    noHeader: true,
    routeRef: convertLegacyRouteRef(rootRouteRef),
    loader: () => import('./components/AgentPage').then(m => <m.AgentPage />),
  },
});

/** @alpha */
export default createFrontendPlugin({
  pluginId: 'aws-genai',
  routes: {
    root: convertLegacyRouteRef(rootRouteRef),
  },
  extensions: [agentApi, agentChatPage],
});
