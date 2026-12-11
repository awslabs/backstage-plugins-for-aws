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
import {
  EntityCardBlueprint,
  EntityContentBlueprint,
} from '@backstage/plugin-catalog-react/alpha';
import { AwsCodePipelineApiClient, awsCodePipelineApiRef } from './api';
import { isAwsCodePipelineAvailable } from './filters';
import { rootRouteRef } from './routes';

const awsCodePipelineApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams({
      api: awsCodePipelineApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: fetchApiRef },
      factory: ({ discoveryApi, fetchApi }) =>
        new AwsCodePipelineApiClient({ discoveryApi, fetchApi }),
    }),
});

const awsCodePipelineEntityContent = EntityContentBlueprint.make({
  params: {
    path: '/aws-codepipeline',
    title: 'AWS CodePipeline',
    group: 'deployment',
    routeRef: convertLegacyRouteRef(rootRouteRef),
    filter: isAwsCodePipelineAvailable,
    loader: () => import('./components/Router').then(m => <m.Router />),
  },
});

const awsCodePipelineEntityCard = EntityCardBlueprint.make({
  params: {
    filter: isAwsCodePipelineAvailable,
    loader: () =>
      import('./components/CodePipelineStateCard').then(m => (
        <m.CodePipelineStateCard />
      )),
  },
});

/** @alpha */
export default createFrontendPlugin({
  pluginId: 'aws-codepipeline',
  routes: {
    root: convertLegacyRouteRef(rootRouteRef),
  },
  extensions: [
    awsCodePipelineApi,
    awsCodePipelineEntityContent,
    awsCodePipelineEntityCard,
  ],
});
