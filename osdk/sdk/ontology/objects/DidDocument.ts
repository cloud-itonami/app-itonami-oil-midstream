import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorManifest } from './ActorManifest.js';
import type { PipelineSegment } from './PipelineSegment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DidDocument {
  export type PropertyKeys =
    | 'createdAt'
    | 'didDocumentSizeBytes'
    | 'didId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDnsResolvable'
    | 'manifestId'
    | 'publishedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationMethodCount';

  export interface Links {
    readonly coveredSegments: PipelineSegment.ObjectSet;
    readonly identifiedBy: $SingleLinkAccessor<ActorManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidDocumentSizeBytes'
     */
    readonly didDocumentSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidId'
     */
    readonly didId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDnsResolvable'
     */
    readonly isDnsResolvable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationMethodCount'
     */
    readonly verificationMethodCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DidDocument, DidDocument.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidDocument.Props = keyof DidDocument.Props,
  > = $Osdk.Instance<DidDocument, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidDocument.Props = keyof DidDocument.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DidDocument extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DidDocument';
  primaryKeyApiName: 'didId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DidDocument.ObjectSet;
    props: DidDocument.Props;
    linksType: DidDocument.Links;
    strictProps: DidDocument.StrictProps;
    requiredProps: 'didId';
    apiName: 'DidDocument';
    description: 'The Decentralized Identifier document published at .well-known/did.json for this actor.';
    displayName: 'DID Document';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveredSegments: $ObjectMetadata.Link<PipelineSegment, true>;
      identifiedBy: $ObjectMetadata.Link<ActorManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'didId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidDocumentSizeBytes'
       */
      didDocumentSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidId'
       */
      didId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDnsResolvable'
       */
      isDnsResolvable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationMethodCount'
       */
      verificationMethodCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DidDocument';
    status: 'ACTIVE';
    titleProperty: 'didId';
    type: 'object';
    visibility: undefined;
  };
}

export const DidDocument = {
  type: 'object',
  apiName: 'DidDocument',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'didId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DidDocument',
  },
} satisfies DidDocument & { internalDoNotUseMetadata: { rid: string } } as DidDocument;
