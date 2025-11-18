"use client";

import { formatDistanceToNow} from "date-fns";
import {
  useRemoveCredential,
  useSuspenseCredentials,
} from "../hooks/use-credentials";
import {
  EntitySearch,
  EntityContainer,
  EntityHeader,
  EntityPagination,
  LoadingView,
  ErrorView,
  EmptyView,
  EntityList,
  EntityItem,
} from "@/components/entity-views";

import { useRouter } from "next/navigation";
import { useCredentialsParams } from "../hooks/use-credentials-params";

import type { Credential } from "../../../../prisma/prisma/generated"
import { CredentialType } from "../../../../prisma/prisma/generated"


import Image from "next/image";
import { useEntitySearch } from "../hooks/use-entity-search";


// ------------------- Credentials Search -------------------

export const CredentialsSearch = () => {
  const [params, setParams] = useCredentialsParams();
  const { searchValue, onSearchChange } = useEntitySearch({
    params,
    setParams,
  });

  return (
    <EntitySearch
      value={searchValue}
      onChange={onSearchChange}
      placeholder="Search Credentials"
    />
  );
};

// ------------------- Credentials List -------------------
export const CredentialsList = () => {
  const credentials = useSuspenseCredentials();

  return (
    <EntityList
      items={credentials.data.items}
      getKey={(credentials) => credentials.id}
      renderItem={(credentials) => <CredentialsItem data={credentials} />}
      emptyView={<CredentialsEmpty />}
    />
  );
};

// ------------------- Credentials Header -------------------
export const CredentialsHeader = ({ disabled }: { disabled?: boolean }) => {

  return (
    <>
      <EntityHeader
        title="Credentials"
        description="Create and manage your credentials"
        newButtonHref="/credentials/new"
        newButtonLabel="New credentials"
        disabled={disabled}
      />
    </>
  );
};

// ------------------- Credentials Pagination -------------------
export const CredentialsPagination = () => {
  const credential = useSuspenseCredentials();
  const [params, setParams] = useCredentialsParams();
  

  return (
    <EntityPagination
  disabled={!credential.isFetched}
  totalPages={credential.data?.totalPages || 1}
  page={credential.data?.page || 1}
  onPageChange={(page) => setParams({ ...params, page })}
/>

  );
};

// ------------------- Workflow Container -------------------
export const CredentialsContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
 
  return (
    <EntityContainer
      header={<CredentialsHeader />}
      search={<CredentialsSearch />}
      pagination={<CredentialsPagination />}
    >
      {children}
    </EntityContainer>
  );
};

export const CredentialsLoading = () => {
  return <LoadingView message="Loading Credentials....." />;
};

export const CredentialsError = () => {
  return <ErrorView message="Error Loading Credentials" />;
};

export const CredentialsEmpty = () => {



  const router = useRouter();

  const handleCreate = () => {
  
      router.push(`/credentials/new`);
      
    }


  return (
    <>
   
      <EmptyView
        onNew={handleCreate}
        message="You haven't created any credentials  yet. Get started by creating Your fist credentials"
      />
    </>
  );
};



const credentialsLogos: Record<CredentialType,string>={
  [CredentialType.OPENAI]:"/logos/openai.svg",
  [CredentialType.ANTHROPIC]:"/logos/anthropic.svg",
  [CredentialType.GEMINI]:'/logos/gemini.svg'
}

export const CredentialsItem = ({ data }: { data: Credential }) => {

  const removeCredential= useRemoveCredential()

  const handleRemove =() =>{
    removeCredential.mutate({id: data.id})
  }



  const logo = credentialsLogos[data.type] || '/logos/openai/svg';


  return (
    <EntityItem
      href={`/credentials/${data.id}`}
      title={data.name}
      subtitle={<>
      Updated {formatDistanceToNow(data.updatedAt,{
        addSuffix:true
      })} {" "}
      &bull; Created {" "}
      {formatDistanceToNow(data.createdAt,{ addSuffix: true})}
      </>}
      image={
        <div className="size-8 flex items-center justify-center">
       <Image src={logo} alt={data.type} width={20} height={20 }/>
        </div>
      }
      onRemove={handleRemove}
      isRemoving={removeCredential.isPending}
    />
  );
};
