import Azure from "../../../../public/assets/azure.svg";
import AWS from "../../../../public/assets/aws.svg";
import GCP from "../../../../public/assets/gcp.svg";
import clockIcon from "../../../../public/assets/clock-icon.svg";
import cloudIcon from "../../../../public/assets/cloud-icon.svg";
import zoomIcon from "../../../../public/assets/zoom -icon.svg";
import lockIcon from "../../../../public/assets/lock-icon.svg";




export interface CloudProviderType {
  icon: any,
  heading: string,
  description: string
}

export const CloudProviders: CloudProviderType[] = [
  {
    icon: Azure,
    heading: 'Microsoft Azure Portal',
    description: "It doesn't cost a fortune to move your work online —in fact, it's free! Starting from 5 GB of free storage.",
  },
  {
    icon: AWS,
    heading: 'Amazone Web Service',
    description: "Synced from a Windows, Mac, or Ubuntu Linux computer to the cloud and vice versa without any problems.",
  },
  {
    icon: GCP,
    heading: 'Google Cloud Platform',
    description: "All information and transactions will be well encrypted and double security in every activity.",
  },
]

export interface DiscoverCards {
  icon: any,
  heading: string,
  description: string
}

export const DiscoverCards: DiscoverCards[] = [
  {
    icon: clockIcon,
    heading: 'Just-In-Time Access',
    description: "Grant precise permissions only when needed, enhancing security and reducing exposure.",
  },
  {
    icon: cloudIcon,
    heading: '⁠Cloud Workload Protection',
    description: "Safeguard your cloud assets with proactive defense mechanisms, ensuring robust security across dynamic environments.",
  },
  {
    icon: lockIcon,
    heading: 'Zero Trust Policy',
    description: "Implement a strict access control model, verifying every user and device to mitigate risks and prevent unauthorized access.",
  },
  {
    icon: zoomIcon,
    heading: 'Template Based Access',
    description: "Streamline access management with pre-defined templates, simplifying provisioning and ensuring consistency across your organization.",
  },
]
